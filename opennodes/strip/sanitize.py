"""Rename the product in strings ComfyUI shows to people.

Finds string literals with ast and rewrites only each literal's span, so the rest of every file stays as upstream
wrote it. A literal is renamed when it reaches a log or print call, an exception, an argparse help or description, an
HTTP response, or a node's description, tooltip or display name, and when names.json says so. Inside a renamed
literal only the standalone word ComfyUI changes; package names, paths, URLs and identifiers that contain it do not.
Comments and docstrings are left alone. A string in the tests is renamed when its renamed text is part of a message this
run renamed, so the tests check what the server now shows.

Literals naming ComfyUI that the rules cannot place are listed in names.json as "rename", "keep", or
{"replace": "<text>"} where the product name needs another form, such as a file name prefix. The run fails while one
has no entry. Run with --check to report without writing.
"""

import ast
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
DECISIONS = HERE / "names.json"
PRODUCT = "OpenNodes UI"
NAME = re.compile(r"(?<![\w./\\-])ComfyUI(?![\w/\\-])")
MENTION = re.compile(r"comfy ?ui", re.I)
SKIP_DIRS = {"custom_nodes", "tests", "tests-unit", "__pycache__", "web", "web_custom_versions", "models", "input",
             "output", "temp", "user", "alembic_db", "script_examples", ".git", "tmp", ".ci", "opennodes", ".venv"}
OUT_CALLS = {"print", "info", "warning", "error", "debug", "critical", "exception", "warn", "log", "add_argument",
             "ArgumentParser", "add_argument_group", "add_mutually_exclusive_group", "log_startup_warning",
             "Response", "json_response", "HTTPBadRequest", "HTTPNotFound", "HTTPForbidden", "HTTPInternalServerError"}
OUT_KEYWORDS = {"help", "description", "tooltip", "display_name", "epilog", "text", "reason", "message", "body"}
OUT_NAMES = {"DESCRIPTION", "NODE_DISPLAY_NAME_MAPPINGS", "SEARCH_ALIASES"}
DATA = re.compile(r"https?://|github\.com|\.py\b|\.json\b|\.ya?ml\b|\.db\b|^\w*ComfyUI\w*$|^comfyui", re.I)


def files():
    for path in sorted(ROOT.rglob("*.py")):
        rel = path.relative_to(ROOT)
        if any(part in SKIP_DIRS for part in rel.parts):
            continue
        yield rel.as_posix(), path


def docstrings(tree):
    found = set()
    for node in ast.walk(tree):
        if isinstance(node, (ast.Module, ast.ClassDef, ast.FunctionDef, ast.AsyncFunctionDef)):
            first = node.body[0] if node.body else None
            if isinstance(first, ast.Expr) and isinstance(first.value, ast.Constant) and isinstance(first.value.value, str):
                found.add(id(first.value))
    return found


def outputs(tree):
    found = set()

    def mark(node):
        for child in ast.walk(node):
            if isinstance(child, (ast.Constant, ast.JoinedStr)):
                found.add(id(child))

    for node in ast.walk(tree):
        if isinstance(node, ast.Call):
            func = node.func
            name = func.attr if isinstance(func, ast.Attribute) else getattr(func, "id", "")
            if name in OUT_CALLS or name.endswith(("Error", "Exception", "Warning")):
                for argument in node.args:
                    mark(argument)
            for keyword in node.keywords:
                if keyword.arg in OUT_KEYWORDS:
                    mark(keyword.value)
        elif isinstance(node, ast.Raise) and node.exc is not None:
            mark(node.exc)
        elif isinstance(node, ast.Assign):
            names = {getattr(target, "id", getattr(target, "attr", "")) for target in node.targets}
            if names & OUT_NAMES:
                mark(node.value)
    return found


def literals(tree):
    inside = set()
    for node in ast.walk(tree):
        if isinstance(node, ast.JoinedStr):
            for child in ast.walk(node):
                if child is not node:
                    inside.add(id(child))
    for node in ast.walk(tree):
        if id(node) in inside:
            continue
        if isinstance(node, ast.Constant) and isinstance(node.value, str):
            yield node, node.value
        elif isinstance(node, ast.JoinedStr):
            yield node, "".join(part.value for part in node.values if isinstance(part, ast.Constant))


def test_files():
    for top in ("tests-unit", "tests"):
        for path in sorted((ROOT / top).rglob("*.py")):
            if "__pycache__" not in path.parts:
                yield path.relative_to(ROOT).as_posix(), path


def scan(rel, path, decisions, undecided, report, shown_out=None, known=None):
    text = path.read_text(encoding="utf-8")
    if not MENTION.search(text):
        return None
    try:
        tree = ast.parse(text)
    except SyntaxError:
        return None
    raw = text.encode("utf-8")
    lines = raw.splitlines(keepends=True)
    line_starts = [0]
    for line in lines:
        line_starts.append(line_starts[-1] + len(line))
    skip = docstrings(tree)
    shown = outputs(tree)
    edits = []
    for node, value in literals(tree):
        if id(node) in skip or not NAME.search(value):
            continue
        key = f"{rel}::{value}"
        decision = decisions.get(key)
        if known is not None:
            messages, pieces = known
            wanted = NAME.sub(PRODUCT, value).strip()
            whole = len(NAME.sub("", value).strip()) >= 4 and any(wanted in message for message in messages)
            part = any(piece in wanted for piece in pieces if len(piece) >= 15)
            if not whole and not part:
                continue
            decision = "rename"
        elif decision is None:
            if id(node) in shown:
                decision = "rename"
            elif DATA.search(value.strip()):
                decision = "keep"
            else:
                undecided.append(key)
                continue
        if decision == "keep":
            continue
        replacement = decision.get("replace", PRODUCT) if isinstance(decision, dict) else PRODUCT
        start = line_starts[node.lineno - 1] + node.col_offset
        end = line_starts[node.end_lineno - 1] + node.end_col_offset
        segment = raw[start:end].decode("utf-8")
        renamed = NAME.sub(replacement, segment)
        if renamed != segment:
            edits.append((start, end, renamed.encode("utf-8")))
            report.append(f"{rel}:{node.lineno}  {value.strip()[:100]!r}")
            if shown_out is not None and replacement == PRODUCT:
                shown_out[0].append(NAME.sub(PRODUCT, value))
                if isinstance(node, ast.JoinedStr):
                    shown_out[1].extend(
                        NAME.sub(PRODUCT, part.value).strip() for part in node.values
                        if isinstance(part, ast.Constant) and NAME.search(part.value)
                    )
    if not edits:
        return None
    for start, end, replacement in sorted(edits, reverse=True):
        raw = raw[:start] + replacement + raw[end:]
    return raw


def main():
    check = "--check" in sys.argv
    decisions = json.loads(DECISIONS.read_text(encoding="utf-8")) if DECISIONS.is_file() else {}
    undecided, report, changed, shown = [], [], 0, ([], [])
    for rel, path in files():
        result = scan(rel, path, decisions, undecided, report, shown_out=shown)
        if result is None:
            continue
        changed += 1
        if not check:
            path.write_bytes(result)
    for rel, path in test_files() if shown[0] else ():
        result = scan(rel, path, decisions, undecided, report, known=shown)
        if result is None:
            continue
        changed += 1
        if not check:
            path.write_bytes(result)
    for line in report:
        print(f"renamed  {line}")
    for key in undecided:
        print(f"UNDECIDED  {key[:160]!r}")
    print(f"names  {len(report)} strings in {changed} files{' (check only)' if check else ''}, {len(undecided)} undecided")
    if undecided:
        sys.exit(1)


if __name__ == "__main__":
    main()
