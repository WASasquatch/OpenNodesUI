import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(os.environ.get("BACKEND_DIR") or Path(__file__).resolve().parents[2])
WORK = Path(tempfile.gettempdir()) / "opennodes-pieces"
END = object()
PIECES = {
    "10-names.patch": {
        "default_workflow.json": [('"widgets_values": ["ComfyUI"]', '"widgets_values": ["OpenNodes"]')],
        "extra_model_paths.yaml.example": [
            ("#Rename this to extra_model_paths.yaml and ComfyUI will load it",
             "#Rename this to extra_model_paths.yaml and OpenNodes UI will load it"),
        ],
    },
    "11-ignore.patch": {
        ".gitignore": [(END, ".claude/\n.agents/\n.amp/\n.cursor/\n.mcp.json\n")],
    },
    "12-compat.patch": {
        "main.py": [("import comfy.options\ncomfy.options.enable_args_parsing()\n",
                     "import opennodes.compat\nimport comfy.options\ncomfy.options.enable_args_parsing()\n")],
    },
}


def git(*args, cwd=ROOT):
    result = subprocess.run(["git", *args], cwd=cwd, capture_output=True)
    if result.returncode != 0:
        sys.exit(f"git {' '.join(args)}: {result.stderr.decode('utf-8', 'replace').strip()}")
    return result.stdout


def apply(rel, pairs):
    path = WORK / rel
    text = path.read_bytes().decode("utf-8")
    for old, new in pairs:
        if old is END:
            text = text if text.endswith("\n") else text + "\n"
            text += new
            continue
        if text.count(old) != 1:
            sys.exit(f"{rel}: expected one {old!r}, found {text.count(old)}")
        text = text.replace(old, new)
    path.write_bytes(text.encode("utf-8"))


def main():
    base = git("merge-base", "HEAD", "upstream/master").decode().strip()
    if WORK.exists():
        subprocess.run(["git", "worktree", "remove", "--force", str(WORK)], cwd=ROOT, capture_output=True)
        shutil.rmtree(WORK, ignore_errors=True)
    git("worktree", "add", "--detach", "-q", str(WORK), base)
    try:
        for name, files in PIECES.items():
            for rel, pairs in files.items():
                apply(rel, pairs)
            patch = git("diff", "--full-index", "--", *files, cwd=WORK)
            (ROOT / "opennodes" / "strip" / "pieces" / name).write_bytes(patch)
            print(f"wrote {name}: {patch.count(b'diff --git')} files")
    finally:
        subprocess.run(["git", "worktree", "remove", "--force", str(WORK)], cwd=ROOT, capture_output=True)


if __name__ == "__main__":
    main()
