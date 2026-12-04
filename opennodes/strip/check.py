"""Check a stripped tree against upstream ComfyUI.

Fails when the engine tree differs from upstream outside the files named in manifest.json, when a comfy-aimdo or
comfy-kitchen pin differs, when a requirement edit is missing, when a replaced file is not the overlay's, when a
deleted path is back, when stripped names or
hosted-service URLs appear in code, when a Python file no longer compiles, or when the bundled frontend in
opennodes/web is missing, is not the OpenNodes UI build or carries source maps.
"""

import io
import json
import re
import subprocess
import sys
import tokenize
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
STATEMENT_STARTS = {tokenize.NEWLINE, tokenize.NL, tokenize.INDENT, tokenize.DEDENT, tokenize.COMMENT, tokenize.ENCODING}


def git(*args):
    return subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True)


def python_files():
    listed = git("ls-files", "--cached", "--others", "--exclude-standard", "*.py").stdout.split("\n")
    for rel in listed:
        if rel and not rel.startswith("opennodes/strip/") and (ROOT / rel).is_file():
            yield rel


def code_tokens(source):
    previous = tokenize.NEWLINE
    for token in tokenize.generate_tokens(io.StringIO(source).readline):
        docstring = token.type == tokenize.STRING and previous in STATEMENT_STARTS
        if token.type in (tokenize.NAME, tokenize.STRING) and not docstring:
            yield token
        previous = token.type


def check_engine(manifest, base, problems):
    changed = git("diff", "--name-only", base, "--", *manifest["engine"]).stdout.split()
    allowed = set(manifest["engine_removals"])
    for rel in changed:
        if rel in allowed:
            continue
        upstream = git("show", f"{base}:{rel}").stdout
        current = (ROOT / rel).read_text(encoding="utf-8") if (ROOT / rel).is_file() else None
        if current is not None and re.sub(r"OpenNodes( UI)?", "ComfyUI", current) == upstream:
            print(f"engine names  {rel}")
        else:
            problems.append(f"engine file differs from upstream: {rel}")
    for line in git("diff", "--numstat", base, "--", *manifest["engine_removals"]).stdout.strip().split("\n"):
        if line:
            added, removed, rel = line.split("\t")
            print(f"engine removals  {rel}: -{removed} +{added}")


def check_pins(manifest, base, problems):
    ours = (ROOT / "requirements.txt").read_text(encoding="utf-8").split("\n")
    theirs = git("show", f"{base}:requirements.txt").stdout.split("\n")
    for name in manifest["pins"]:
        mine = [line.strip() for line in ours if line.startswith(name)]
        upstream = [line.strip() for line in theirs if line.startswith(name)]
        if mine != upstream:
            problems.append(f"pin differs: {mine} here, {upstream} upstream")
        else:
            print(f"pin  {', '.join(mine)}")


def requirement_name(line):
    match = re.match(r"\s*([A-Za-z0-9._-]+)", line)
    return match.group(1).lower().replace("_", "-") if match else None


def check_requirements(manifest, problems):
    for rel, edits in manifest["requirements"].items():
        lines = [line.strip() for line in (ROOT / rel).read_text(encoding="utf-8").split("\n")]
        names = {requirement_name(line) for line in lines}
        for name, edit in edits.items():
            wanted = edit["lines"] if isinstance(edit, dict) else [edit] if edit else []
            if name.lower().replace("_", "-") in names:
                problems.append(f"{rel} still lists {name}")
            for line in wanted:
                if line not in lines:
                    problems.append(f"{rel} lacks {line}")
                else:
                    print(f"requirement  {rel}: {line}")
            for skipped in edit.get("skip", []) if isinstance(edit, dict) else []:
                if skipped in names:
                    problems.append(f"{rel} lists {skipped}")


def check_overlay(problems):
    overlay = HERE / "overlay"
    count = 0
    for source in sorted(overlay.rglob("*")) if overlay.is_dir() else []:
        if not source.is_file():
            continue
        rel = source.relative_to(overlay).as_posix()
        target = ROOT / rel
        count += 1
        if not target.is_file() or target.read_bytes() != source.read_bytes():
            problems.append(f"replaced file differs from overlay: {rel}")
    print(f"overlay  {count} files")


def check_deleted(manifest, problems):
    overlay = HERE / "overlay"
    for rel in manifest["delete"]:
        target = ROOT / rel
        if not target.exists():
            continue
        found = [target] if target.is_file() else [path for path in target.rglob("*") if path.is_file()]
        for path in found:
            inside = path.relative_to(ROOT).as_posix()
            if not (overlay / inside).is_file():
                problems.append(f"deleted path holds a file that is not the overlay's: {inside}")


def check_frontend(problems):
    web = ROOT / "opennodes" / "web"
    index = web / "index.html"
    if not index.is_file():
        problems.append("opennodes/web has no index.html")
        return
    if "__OPENNODES__" not in index.read_text(encoding="utf-8"):
        problems.append("opennodes/web is not the OpenNodes UI frontend")
    maps = sum(1 for _ in web.rglob("*.map"))
    if maps:
        problems.append(f"opennodes/web carries {maps} source maps")
    print(f"frontend  {sum(1 for path in web.rglob('*') if path.is_file())} files in opennodes/web")


def check_code(manifest, problems):
    forbidden = re.compile("|".join(re.escape(name) for name in manifest["forbidden"]))
    hosted = re.compile(manifest["hosted"])
    count = 0
    for rel in python_files():
        source = (ROOT / rel).read_text(encoding="utf-8-sig")
        count += 1
        try:
            compile(source, rel, "exec")
        except SyntaxError as error:
            problems.append(f"{rel}:{error.lineno}: does not compile: {error.msg}")
            continue
        if rel.startswith("opennodes/"):
            continue
        if not forbidden.search(source) and not hosted.search(source):
            continue
        for token in code_tokens(source):
            found = forbidden.search(token.string)
            if found:
                problems.append(f"{rel}:{token.start[0]}: stripped name {found.group(0)}")
            if token.type == tokenize.STRING and hosted.search(token.string):
                problems.append(f"{rel}:{token.start[0]}: hosted-service URL")
    print(f"scanned  {count} Python files")


def upstream_base(manifest):
    recorded = HERE / "upstream.txt"
    if recorded.exists():
        commit = recorded.read_text(encoding="utf-8").split()[0]
        if git("cat-file", "-e", f"{commit}^{{commit}}").returncode != 0:
            sys.exit(f"upstream commit {commit} is not fetched: git fetch --depth=1 upstream {commit}")
        return commit
    result = git("merge-base", "HEAD", manifest["upstream"])
    if result.returncode != 0:
        sys.exit(f"cannot find the upstream base: {result.stderr.strip()}")
    return result.stdout.strip()


def main():
    manifest = json.loads((HERE / "manifest.json").read_text(encoding="utf-8"))
    base = upstream_base(manifest)
    print(f"upstream base  {base[:9]}")
    problems = []
    check_engine(manifest, base, problems)
    check_pins(manifest, base, problems)
    check_requirements(manifest, problems)
    check_overlay(problems)
    check_deleted(manifest, problems)
    check_frontend(problems)
    check_code(manifest, problems)
    names = subprocess.run([sys.executable, "-I", str(HERE / "sanitize.py"), "--check"], cwd=ROOT,
                           capture_output=True, text=True)
    pending = [line for line in names.stdout.split("\n") if line.startswith(("renamed", "UNDECIDED"))]
    for line in pending:
        problems.append(f"names not applied: {line}")
    if not pending:
        print("names  applied")
    for problem in problems:
        print(f"FAIL  {problem}")
    if problems:
        sys.exit(1)
    print("ok")


if __name__ == "__main__":
    main()
