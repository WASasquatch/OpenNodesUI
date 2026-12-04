"""Apply the OpenNodes UI strip to an upstream ComfyUI tree.

Deletes the paths in manifest.json, replaces or drops the named requirement lines, copies overlay/ over the tree,
then applies each patch in pieces/ in order.
Safe to run twice: work already done is reported and skipped.
"""

import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent


def git(*args):
    return subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True)


def upstream_base(manifest):
    result = git("merge-base", "HEAD", manifest["upstream"])
    if result.returncode != 0:
        sys.exit(f"cannot find the upstream base: {result.stderr.strip()}")
    return result.stdout.strip()


def delete_paths(manifest, base):
    for rel in manifest["delete"]:
        target = ROOT / rel
        if target.is_dir():
            shutil.rmtree(target)
            print(f"deleted  {rel}")
        elif target.exists():
            target.unlink()
            print(f"deleted  {rel}")
        elif git("cat-file", "-e", f"{base}:{rel}").returncode == 0:
            print(f"gone     {rel}")
        else:
            sys.exit(f"delete list: {rel} is not in upstream at {base[:9]}. Upstream moved or removed it.")


def requirement_name(line):
    match = re.match(r"\s*([A-Za-z0-9._-]+)", line)
    return match.group(1).lower().replace("_", "-") if match else None


def replacement(rel, name, edit, upstream):
    if not isinstance(edit, dict):
        return [edit] if edit else []
    theirs = next((line.strip() for line in upstream if requirement_name(line) == name), None)
    if theirs != edit["for"]:
        sys.exit(f"{rel}: upstream lists {theirs}, the strip was written for {edit['for']}. "
                 "Run .claude/skills/sync-upstream/template_pins.py to rewrite the split.")
    return edit["lines"]


def edit_requirements(manifest, base):
    for rel, edits in manifest["requirements"].items():
        wanted = {name.lower().replace("_", "-"): line for name, line in edits.items()}
        upstream = git("show", f"{base}:{rel}").stdout.split("\n")
        missing = set(wanted) - {requirement_name(line) for line in upstream}
        if missing:
            sys.exit(f"{rel}: upstream no longer lists {', '.join(sorted(missing))}")
        path = ROOT / rel
        lines = path.read_text(encoding="utf-8").split("\n")
        kept = []
        for line in lines:
            name = requirement_name(line)
            if name not in wanted:
                kept.append(line)
                continue
            lines_in = replacement(rel, name, wanted[name], upstream)
            kept.extend(lines_in)
            if lines_in:
                print(f"replaced {rel}: {line.strip()} with {', '.join(lines_in)}")
            else:
                print(f"dropped  {rel}: {line.strip()}")
        if kept != lines:
            path.write_text("\n".join(kept), encoding="utf-8", newline="\n")


def copy_overlay():
    overlay = HERE / "overlay"
    if not overlay.is_dir():
        return
    count = 0
    for source in sorted(overlay.rglob("*")):
        if not source.is_file():
            continue
        target = ROOT / source.relative_to(overlay)
        target.parent.mkdir(parents=True, exist_ok=True)
        if not target.is_file() or target.read_bytes() != source.read_bytes():
            shutil.copyfile(source, target)
            count += 1
    print(f"replaced {count} files from overlay/")


def revert_names(base):
    """Put back upstream's lines where the only difference is the renamed product, so the pieces' context matches."""
    import difflib

    reverted = 0
    for rel in git("diff", "--name-only", base, "--", "*.py").stdout.split():
        path = ROOT / rel
        if not path.is_file():
            continue
        current = path.read_text(encoding="utf-8").splitlines(keepends=True)
        if not any("OpenNodes" in line for line in current):
            continue
        upstream = git("show", f"{base}:{rel}").stdout.splitlines(keepends=True)
        plain = [re.sub(r"OpenNodes( UI)?", "ComfyUI", line) for line in current]
        result, changed = [], False
        matcher = difflib.SequenceMatcher(a=upstream, b=plain, autojunk=False)
        for tag, a0, a1, b0, b1 in matcher.get_opcodes():
            if tag == "equal":
                result.extend(upstream[a0:a1])
                changed = changed or upstream[a0:a1] != current[b0:b1]
            else:
                result.extend(current[b0:b1])
        if changed:
            path.write_text("".join(result), encoding="utf-8", newline="")
            reverted += 1
    if reverted:
        print(f"reverted names in {reverted} files before the pieces")


def apply_pieces(manifest):
    for name in manifest["pieces"]:
        patch = str(HERE / "pieces" / name)
        if git("apply", "--check", patch).returncode == 0:
            result = git("apply", patch)
            if result.returncode != 0:
                sys.exit(f"{name}: {result.stderr.strip()}")
            print(f"applied  {name}")
        elif git("apply", "--reverse", "--check", patch).returncode == 0:
            print(f"present  {name}")
        else:
            reason = git("apply", "--check", patch).stderr.strip()
            sys.exit(f"{name} does not apply. A hook moved upstream.\n{reason}")


def main():
    manifest = json.loads((HERE / "manifest.json").read_text(encoding="utf-8"))
    base = upstream_base(manifest)
    delete_paths(manifest, base)
    edit_requirements(manifest, base)
    copy_overlay()
    revert_names(base)
    apply_pieces(manifest)
    if subprocess.run([sys.executable, "-I", str(HERE / "sanitize.py")], cwd=ROOT).returncode != 0:
        sys.exit("sanitize.py: a string naming ComfyUI has no decision in names.json")


if __name__ == "__main__":
    main()
