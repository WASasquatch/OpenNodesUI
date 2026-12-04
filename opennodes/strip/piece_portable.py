import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(os.environ.get("BACKEND_DIR") or Path(__file__).resolve().parents[2])
WORK = Path(tempfile.gettempdir()) / "opennodes-piece-09"
PIECE = ROOT / "opennodes" / "strip" / "pieces" / "09-portable.patch"
LEFT = re.compile(r"(?i)comfy ?ui")


def git(*args, cwd=ROOT):
    result = subprocess.run(["git", *args], cwd=cwd, capture_output=True, text=True)
    if result.returncode != 0:
        sys.exit(f"git {' '.join(args)}: {result.stderr.strip()}")
    return result.stdout


def read(rel):
    return (WORK / rel).read_bytes().decode("utf-8")


def write(rel, text):
    (WORK / rel).write_bytes(text.encode("utf-8"))


def once(text, old, new, rel, count=1):
    if text.count(old) != count:
        sys.exit(f"{rel}: expected {count} of {old[:70]!r}, found {text.count(old)}")
    return text.replace(old, new)


def clean(text, rel, allowed=()):
    rest = text
    for keep in allowed:
        rest = rest.replace(keep, "")
    found = LEFT.search(rest)
    if found:
        line = rest[: found.start()].count("\n") + 1
        sys.exit(f"{rel}:{line}: still names ComfyUI after the edits")


def rename(old, new, edit):
    git("mv", old, new, cwd=WORK)
    write(new, edit(read(new), new))


def updater(text, rel):
    return once(text, "..\\ComfyUI\\", "..\\OpenNodesUI\\", rel, 2)


def update_py(text, rel):
    nl = "\r\n" if "\r\n" in text else "\n"
    text = once(text, '".ci/update_windows/update_comfyui_stable.bat"', '".ci/update_windows/update_opennodesui_stable.bat"', rel)
    text = once(text, '"update_comfyui_stable.bat"', '"update_opennodesui_stable.bat"', rel)
    text = once(
        text,
        f'repo_req_path = os.path.join(repo_path, "requirements.txt"){nl}',
        f'repo_req_path = os.path.join(repo_path, "requirements.txt"){nl}'
        f'manager_req_path = os.path.join(cur_path, "current_manager_requirements.txt"){nl}'
        f'repo_manager_req_path = os.path.join(repo_path, "manager_requirements.txt"){nl}',
        rel,
    )
    old = (
        f"if not os.path.exists(req_path) or not files_equal(repo_req_path, req_path):{nl}"
        f"    import subprocess{nl}"
        f"    try:{nl}"
        f"        subprocess.check_call([sys.executable, '-s', '-m', 'pip', 'install', '-r', repo_req_path]){nl}"
        f"        shutil.copy(repo_req_path, req_path){nl}"
        f"    except:{nl}"
        f"        pass{nl}"
    )
    new = (
        f"for req_path, repo_req_path in ((req_path, repo_req_path), (manager_req_path, repo_manager_req_path)):{nl}"
        f"    if os.path.exists(repo_req_path) and (not os.path.exists(req_path) or not files_equal(repo_req_path, req_path)):{nl}"
        f"        import subprocess{nl}"
        f"        try:{nl}"
        f"            subprocess.check_call([sys.executable, '-s', '-m', 'pip', 'install', '-r', repo_req_path]){nl}"
        f"            shutil.copy(repo_req_path, req_path){nl}"
        f"        except:{nl}"
        f"            pass{nl}"
    )
    return once(text, old, new, rel)


def launcher(text, rel):
    text = once(text, "ComfyUI\\main.py", "OpenNodesUI\\main.py", rel)
    text = once(text, "--windows-standalone-build", "--windows-standalone-build --enable-manager", rel)
    if "and ComfyUI did not start" in text:
        text = once(text, "and ComfyUI did not start", "and OpenNodes UI did not start", rel)
    clean(text, rel)
    return text


README_EDITS = [
    ("ComfyUI\\models\\checkpoints", "OpenNodesUI\\models\\checkpoints"),
    ("run_nvidia_gpu_fast_fp16_accumulation.bat", "advanced\\run_nvidia_gpu_fast_fp16_accumulation.bat"),
    ("run_cpu.bat", "advanced\\run_cpu.bat"),
    ("To update the ComfyUI code: update\\update_comfyui.bat", "To update OpenNodes UI: update\\update_opennodesui.bat"),
    ("To update ComfyUI with the python dependencies", "To update OpenNodes UI with the python dependencies"),
    ("update\\update_comfyui_and_python_dependencies.bat", "update\\update_opennodesui_and_python_dependencies.bat"),
    ("TO SHARE MODELS BETWEEN COMFYUI AND ANOTHER UI:", "TO SHARE MODELS BETWEEN OPENNODES UI AND ANOTHER UI:"),
    ("In the ComfyUI directory", "In the OpenNodesUI directory"),
    ("running comfyui with:", "running OpenNodes UI with:"),
]


def readme(text, rel):
    for old, new in README_EDITS:
        if old in text:
            text = once(text, old, new, rel)
    clean(text, rel)
    return text


def main():
    base = git("merge-base", "HEAD", "upstream/master").strip()
    if WORK.exists():
        subprocess.run(["git", "worktree", "remove", "--force", str(WORK)], cwd=ROOT, capture_output=True)
        shutil.rmtree(WORK, ignore_errors=True)
    git("worktree", "add", "--detach", "-q", str(WORK), base)
    try:
        rename(".ci/update_windows/update_comfyui.bat", ".ci/update_windows/update_opennodesui.bat", updater)
        rename(".ci/update_windows/update_comfyui_stable.bat", ".ci/update_windows/update_opennodesui_stable.bat", updater)
        rel = ".ci/update_windows/update.py"
        write(rel, update_py(read(rel), rel))
        for path in sorted((WORK / ".ci").glob("windows_*_base_files/**/*")):
            rel = path.relative_to(WORK).as_posix()
            if path.suffix == ".bat" and "disable_api_nodes" not in path.name:
                write(rel, launcher(read(rel), rel))
            elif path.name == "README_VERY_IMPORTANT.txt":
                write(rel, readme(read(rel), rel))
        git("add", "-A", ".ci", cwd=WORK)
        diff = subprocess.run(["git", "diff", "--cached", "-M", "--full-index"], cwd=WORK, capture_output=True)
        if diff.returncode != 0:
            sys.exit(diff.stderr.decode("utf-8", "replace").strip())
        PIECE.write_bytes(diff.stdout)
        print(f"wrote {PIECE.relative_to(ROOT)}: {diff.stdout.count(b'diff --git')} files")
    finally:
        subprocess.run(["git", "worktree", "remove", "--force", str(WORK)], cwd=ROOT, capture_output=True)


if __name__ == "__main__":
    main()
