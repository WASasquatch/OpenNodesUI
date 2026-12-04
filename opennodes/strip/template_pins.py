import json
import os
import re
import subprocess
import sys
import urllib.request
from pathlib import Path

ROOT = Path(os.environ.get("BACKEND_DIR") or Path(__file__).resolve().parents[2])
MANIFEST = ROOT / "opennodes" / "strip" / "manifest.json"
META = "comfyui-workflow-templates"
SKIP = ["comfyui-workflow-templates-media-api"]


def upstream_line(ref):
    text = subprocess.run(["git", "show", f"{ref}:requirements.txt"], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    for line in text.split("\n"):
        if re.match(rf"\s*{re.escape(META)}\s*==", line):
            return line.strip()
    sys.exit(f"upstream requirements.txt at {ref} has no {META} pin")


def split(line):
    pinned = line.split("==", 1)[1].strip()
    request = urllib.request.Request(f"https://pypi.org/pypi/{META}/{pinned}/json", headers={"User-Agent": "opennodes-strip"})
    with urllib.request.urlopen(request, timeout=30) as response:
        info = json.load(response)["info"]
    lines = []
    for requirement in info.get("requires_dist") or []:
        if ";" in requirement:
            continue
        name = re.match(r"[A-Za-z0-9._-]+", requirement).group(0).lower().replace("_", "-")
        if name in SKIP:
            continue
        lines.append(requirement.replace(" ", ""))
    return sorted(lines)


def main():
    ref = sys.argv[1] if len(sys.argv) > 1 else "upstream/master"
    line = upstream_line(ref)
    lines = split(line)
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    manifest["requirements"]["requirements.txt"][META] = {"for": line, "lines": lines, "skip": SKIP}
    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(f"{line} split into {len(lines)} packages, without {', '.join(SKIP)}")


main()
