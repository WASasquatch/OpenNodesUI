#!/bin/bash
set -uo pipefail
exec </dev/null

ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)
MODE=${1:-check}
REF=${2:-upstream/master}
BRANCH=${BRANCH:-master}
PY=${PYTHON:-python3}
case "$PY" in */*) PY=$(cd "$(dirname "$PY")" && pwd)/$(basename "$PY") || exit 1 ;; esac
FRONTEND=${FRONTEND_DIR:-}
[ -z "$FRONTEND" ] || FRONTEND=$(cd "$FRONTEND" && pwd) || exit 1
WORK=$(mktemp -d)
TREE=${TREE_DIR:-$WORK/tree}
LOGS=${LOG_DIR:-$WORK/logs}
mkdir -p "$LOGS"
export PYTHONDONTWRITEBYTECODE=1
PY_BIN=$(dirname "$(command -v "$PY")")
export PATH="$PY_BIN:$PATH"

say() { echo "$*"; }
cleanup() { [ -n "${KEEP:-}" ] || git -C "$ROOT" worktree remove --force "$TREE" > /dev/null 2>&1; }
step() {
  local name=$1; shift
  if "$@" > "$LOGS/$name.log" 2>&1; then say "pass  $name"; return 0; fi
  say "FAIL  $name"
  tail -40 "$LOGS/$name.log" | sed 's/^/      /'
  cleanup
  exit 1
}

case "$MODE" in check|commit) ;; *) echo "usage: sync.sh check|commit [upstream ref]"; exit 2 ;; esac

git -C "$ROOT" remote get-url upstream > /dev/null 2>&1 \
  || git -C "$ROOT" remote add upstream https://github.com/comfyanonymous/ComfyUI.git
git -C "$ROOT" fetch -q upstream --tags || { say "cannot fetch ComfyUI"; exit 1; }
TARGET=$(git -C "$ROOT" rev-parse "$REF^{commit}") || exit 1
say "upstream  ${TARGET:0:9}  $(git -C "$ROOT" log --format=%s -1 "$TARGET" | cut -c1-70)"

git -C "$ROOT" worktree add -q --detach "$TREE" "$TARGET" || exit 1
rsync -a --exclude web --exclude __pycache__ "$ROOT/opennodes/" "$TREE/opennodes/"
echo "$TARGET" > "$TREE/opennodes/strip/upstream.txt"

if [ -n "$FRONTEND" ]; then
  if ! grep -qs "__OPENNODES__" "$FRONTEND/dist/index.html"; then
    step frontend-install bash -c "cd '$FRONTEND' && pnpm install --no-frozen-lockfile"
    step frontend-build bash -c "cd '$FRONTEND' && NODE_OPTIONS=--max-old-space-size=8192 pnpm build:dist"
  fi
  mkdir -p "$TREE/opennodes/web"
  rsync -a --delete --exclude '*.map' "$FRONTEND/dist/" "$TREE/opennodes/web/"
  say "pass  frontend $(find "$TREE/opennodes/web" -type f | wc -l) files"
else
  rsync -a "$ROOT/opennodes/web/" "$TREE/opennodes/web/"
fi
LEAK=$(grep -rIlE "/home/[a-z]+/|/mnt/c/|[A-Z]:\\\\Users\\\\" "$TREE/opennodes/web" | head -5)
[ -z "$LEAK" ] || { say "FAIL  machine paths in the frontend build: $LEAK"; cleanup; exit 1; }

WANTED=$("$PY" -c "import json,sys;print(json.load(open(sys.argv[1]))['requirements']['requirements.txt']['comfyui-workflow-templates']['for'])" "$TREE/opennodes/strip/manifest.json")
if ! git -C "$TREE" show "$TARGET:requirements.txt" | grep -qxF "$WANTED"; then
  step template-pins env BACKEND_DIR="$TREE" "$PY" -I "$TREE/opennodes/strip/template_pins.py" "$TARGET"
fi

step strip bash -c "cd '$TREE' && '$PY' opennodes/strip/apply.py"
if [ -n "${INSTALL_REQUIREMENTS:-}" ]; then
  step requirements bash -c "cd '$TREE' && '$PY' -m pip install -q -r requirements.txt -r manager_requirements.txt -r tests-unit/requirements.txt"
fi
step check bash -c "cd '$TREE' && '$PY' opennodes/strip/check.py"
git -C "$TREE" add -A
NEW_TREE=$(git -C "$TREE" write-tree)
step unit-tests bash -c "cd '$TREE' && '$PY' -m pytest tests-unit -q -p no:cacheprovider -p no:warnings"
step fork-tests bash -c "cd '$TREE' && '$PY' -m pytest opennodes/tests -q -p no:cacheprovider -p no:warnings"
step execution-tests bash -c "cd '$TREE' && '$PY' -m pytest tests/execution -q -p no:cacheprovider --skip-timing-checks --port 8195"
step boot bash -c "cd '$TREE' && '$PY' main.py --cpu --quick-test-for-ci --base-directory '$WORK/run'"

if [ "$MODE" = check ]; then
  say "all checks passed on ComfyUI ${TARGET:0:9}"
  cleanup
  exit 0
fi

BASE=$(git -C "$ROOT" rev-parse --verify -q "refs/heads/$BRANCH^{commit}" || true)
if [ -z "${FRESH:-}" ] && [ -n "$BASE" ] && git -C "$ROOT" cat-file -e "$BASE:opennodes/strip/manifest.json" 2> /dev/null; then
  if [ "$(git -C "$ROOT" rev-parse "$BASE^{tree}")" = "$NEW_TREE" ]; then
    say "$BRANCH already holds this tree"
    cleanup
    exit 0
  fi
  PARENTS=(-p "$BASE")
else
  PARENTS=()
fi
COMMIT=$(git -C "$ROOT" commit-tree "$NEW_TREE" "${PARENTS[@]}" -m "Sync with ComfyUI ${TARGET:0:9}" -m "$(git -C "$ROOT" log --format=%s -1 "$TARGET")")
git -C "$ROOT" update-ref "refs/heads/$BRANCH" "$COMMIT"
cleanup
say "committed ${COMMIT:0:9} on $BRANCH"
echo "$COMMIT" > "$LOGS/commit.txt"
