# opennodes

Everything OpenNodes UI adds to ComfyUI lives in this folder. Upstream files outside it are changed only by the strip.

## readme

The art the top-level README uses, all greyscale: `banner-dark.png` and `banner-light.png` for GitHub's two themes, `editor.jpg` and `desktop.jpg`, `opennodes.svg` (the mark), and `icons/`, one SVG per feature card plus the `yes` and `no` marks of the comparison table. The README refers to them by relative path.

## web

The built OpenNodes UI frontend, without source maps. The server serves this folder by default, so a clone needs nothing else for its interface. `--front-end-root <folder>` serves another build in its place.

It is a build of the OpenNodes UI frontend repository, which holds the source. Replace the whole folder with that repository's `dist/`, less its `*.map` files, whenever the frontend changes.

## portable

`portable/build.ps1` builds the Windows portable, `OpenNodesUI_windows_portable`, laid out like ComfyUI's:

| Path | What |
|---|---|
| `python_embeded/` | Python's embeddable build with PyTorch, every package in `requirements.txt` and `manager_requirements.txt`, and `pygit2` for the updater |
| `OpenNodesUI/` | This repository, with the TAESD preview decoders in `models/vae_approx` and `opennodes-portable` in `.comfy_environment` |
| `run_<gpu>_gpu.bat` and the rest | The launchers from `.ci/windows_<gpu>_base_files`. Each starts the server with `--enable-manager` |
| `update/` | `update_opennodesui.bat`, `update_opennodesui_stable.bat` and `update_opennodesui_and_python_dependencies.bat` |

```
pwsh opennodes/portable/build.ps1 -Source <a clean checkout> -Out <folder> -Target nvidia -Archive -Test
```

`-Target` picks one of the builds ComfyUI's portable releases offer:

| Target | Python | PyTorch | Launchers |
|---|---|---|---|
| `nvidia` | 3.13 | CUDA 13.0, `download.pytorch.org/whl/cu130` | `windows_nvidia_base_files` |
| `nvidia_cu126` | 3.12 | CUDA 12.6, for older NVIDIA cards and drivers | `windows_nvidia_base_files` |
| `nvidia_arm64` | 3.14, arm64 | NVIDIA's nightly for Windows on Arm, `pypi.nvidia.com/nvtorch_oot_nightly` | `windows_nvidia_base_files` |
| `amd` | 3.12 | ROCm 7.2.1, AMD's Windows packages from `repo.radeon.com/rocm/windows/rocm-rel-7.2.1`, as ComfyUI's portable ships them | `windows_amd_base_files` |
| `intel` | 3.13 | XPU, `download.pytorch.org/whl/xpu` | `windows_intel_base_files` |

`-Python` overrides the target's Python version. `-DropTemplateMedia` leaves the template media packages out, as ComfyUI's portable does; the first update puts them back. The release workflow drops them by default: with them the nvidia archive is 2.12 GiB, over GitHub's 2 GiB limit for a release file. `-Archive` writes `OpenNodesUI_windows_portable_<target>.7z` with 7-Zip, and `-Test` starts the build once on the CPU and, when the copy has a `.git` folder, runs the updater.

PyTorch is installed from the target's index alone, before the requirements. With PyPI in the same command, pip takes PyPI's CPU build whenever its version is newer than the index's newest. The build stops when the installed torch is not the target's build. `update_opennodesui_and_python_dependencies.bat` updates PyTorch from the same index.

The source must be a clean checkout: the build copies the folder as it is, `.git` included, and the updater pulls `master` from that checkout's `origin`. The workflow `.github/workflows/opennodes-portable.yml` runs the same script for each target, `nvidia_arm64` on a Windows on Arm runner, and uploads the archives to a draft release. It starts by itself when an `onui-v*` tag is pushed, or by hand from Actions with any tag. Release tags carry the `onui-v` prefix because the clone also holds ComfyUI's own `v` tags.

## compat

`compat.py` puts back, with no behaviour, the names the strip removed that custom node packs still use, so a pack loads as it does on ComfyUI:

| Name | Here |
|---|---|
| `io.Schema(is_api_node=..., price_badge=...)` | Accepted and ignored, so a pack's own API nodes, such as Fill-Nodes' fal.ai nodes, register |
| `io.PriceBadge`, `io.PriceBadgeDepends` | Classes that take the same arguments and draw nothing |
| `args.disable_api_nodes` | Follows `--offline`, as upstream's alias does |
| `args.disable_partner_nodes`, `args.disable_product_tips` | True |
| `args.enable_agent`, `args.comfy_api_base`, `args.front_end_version` | Off or empty |
| `import comfy_api_nodes...` | Succeeds; anything taken from it raises `Comfy partner nodes are not part of OpenNodes UI.` when used |

Piece `12-compat` imports it on the first line of `main.py`. It patches each module as that module loads, so it adds nothing to start-up and imports nothing early. The hidden inputs that carried a Comfy account token or API key stay removed: a node that asks for one is a partner node.

`tests/test_compat.py` checks each name, and starts the server with a pack that uses all of them; `sync.sh` and CI run it.

## strip

Removes ComfyUI's paid, partner, cloud and account features from an upstream tree, and makes Open Manager the bundled manager.

| File | What |
|---|---|
| `strip/manifest.json` | Paths to delete, requirement lines to replace or drop, the pieces in order, and what the check enforces |
| `strip/pieces/` | One patch per concern |
| `strip/overlay/` | Files that replace ComfyUI's at the same path: the README, `NOTICE.md`, and the contributing and security notes |
| `strip/apply.py` | Deletes the paths, edits the requirement lines, copies the overlay, applies the pieces, renames the product |
| `strip/sanitize.py` | Renames ComfyUI to OpenNodes UI in the strings the server shows; `apply.py` runs it last |
| `strip/names.json` | The decisions `sanitize.py` cannot make by itself |
| `strip/check.py` | Verifies a stripped tree |
| `strip/sync.sh` | Takes a new upstream commit: strips it in a worktree, brings in the frontend build, runs the check and the tests, and with `commit` records it as one commit |
| `strip/template_pins.py` | Writes the template package split into the manifest from PyPI |
| `strip/piece_portable.py` | Writes piece `09-portable` from upstream's `.ci/` files |

```
python opennodes/strip/apply.py
python opennodes/strip/check.py
```

### Syncing with ComfyUI

`.github/workflows/opennodes-sync.yml` runs daily at 05:17 UTC, three hours after the frontend repository's own sync, and on demand with an upstream ref. A scheduled run stops at once when `opennodes/strip/upstream.txt` already names ComfyUI's newest `master` and the frontend's `main` has nothing newer than this `master`; otherwise it syncs to upstream's newest commit, so a missed or failed day is caught up by the next. It runs `strip/sync.sh commit`:

1. A worktree of upstream's commit gets this repository's `opennodes/` folder.
2. The frontend repository's `main` (this repository's name plus `-frontend`, or the repository variable `OPENNODES_FRONTEND_REPO` when set) is built and copied into `opennodes/web` without source maps.
3. When upstream moved its `comfyui-workflow-templates` pin, `template_pins.py` writes the new split.
4. `apply.py`, the requirements, `check.py`, the unit tests, the execution tests and a start on the CPU.
5. The tree becomes one commit on top of `master`, pushed to `master`, with upstream's commit recorded in `opennodes/strip/upstream.txt`. Clones and portable installs fast-forward.

When a step fails, nothing is pushed and the workflow opens an issue with the log, or comments on the one already open; the next sync that passes closes it. A piece that stops applying is the usual cause: rewrite it, as below, and run the workflow again.

The same script makes the first commit of a new repository: on a clone that has this folder, `BRANCH=master bash opennodes/strip/sync.sh commit upstream/master` records the stripped tree as one commit on top of upstream's history, ready to push. `FRONTEND_DIR` names a frontend checkout to build from; without it the build already in `opennodes/web` is used.

`.github/workflows/opennodes-ci.yml` runs the check and the tests on every push and pull request to `master`.

`apply.py` is safe to run twice. It stops and names the piece when a patch no longer applies, and names the path when upstream has moved or removed something on the delete list. Before the pieces it puts back upstream's text on lines that differ only by the renamed product, so the pieces still find their context in a tree that was already renamed.

`check.py` fails when:
- a file in the engine tree differs from upstream by more than the product name, other than the files listed under `engine_removals`
- the `comfy-aimdo` or `comfy-kitchen` pin differs from upstream's
- a requirement edit is missing
- a replaced file is not the overlay's copy
- a deleted path holds a file other than the overlay's
- a stripped name or a hosted-service URL appears in Python code
- a Python file does not compile
- `web/` has no `index.html`, is not the OpenNodes UI build, or carries source maps
- a string `sanitize.py` would rename is still unrenamed, or has no decision

Both compare against the merge base of `HEAD` and `upstream/master`.

### Names

`sanitize.py` finds string literals with Python's `ast` and rewrites only each literal's span, so the rest of a file stays as upstream wrote it. A literal is renamed when it reaches a log or print call, an exception, an argparse help or description, an HTTP response, or a node's description, tooltip or display name. Inside it only the standalone word ComfyUI changes: `ComfyUI-Manager`, `comfyui-frontend-package`, paths, URLs and identifiers stay. Comments and docstrings are ComfyUI's and stay too.

`names.json` holds the rest, keyed by file and literal text so a decision survives upstream moving the line: `"rename"`, `"keep"` for a statement of fact about ComfyUI, such as the `ComfyUI version` log line, or `{"replace": "OpenNodes"}` where a space would not do, such as the default file name prefix of the save nodes. `apply.py` stops while a literal naming ComfyUI has no rule and no decision, and lists it.

Custom node packs are never renamed. Their text is theirs.

### Templates

`requirements.txt` takes the template packages one by one in place of the `comfyui-workflow-templates` meta package, leaving out `comfyui-workflow-templates-media-api`, the media of the partner node templates. The manifest records the meta package line the split was made for; `apply.py` stops when upstream's line moves, and `strip/template_pins.py` writes the new split from PyPI, which `sync.sh` runs by itself. Piece `08-frontend` loads templates through `comfyui_workflow_templates_core` and skips any whose bundle is not installed.

### Requirements

`requirements` in the manifest maps a requirements file to package names. Each name carries the line that replaces it, `null` to drop it, or a split: the upstream line it was written for, the lines that replace it and the packages that must stay out.

`requirements.txt` no longer lists `comfyui-frontend-package`: the frontend is in `web/`.

`manager_requirements.txt` lists `comfyui-open-manager` in place of `comfyui_manager`. The manager loads only with `--enable-manager`, as upstream. To take a new Open Manager release, change the version in the manifest and run `apply.py` on a clean upstream tree.

### Documents and the licence

ComfyUI is GPL-3.0, so this fork has to say that it is a modified version, when it was modified, and keep ComfyUI's licence and credit in place.

- `LICENSE` is ComfyUI's and is never touched.
- `strip/overlay/NOTICE.md` names ComfyUI as the source, gives the date the changes began, lists what was changed and lists the software installed with it. Update its list when a piece or a deleted path is added.
- `strip/overlay/README.md`, `CONTRIBUTING.md` and `SECURITY.md` replace ComfyUI's, which describe Comfy Org's products, community and support.
- ComfyUI's issue templates and `CODEOWNERS` are deleted. They send people to Comfy Org.
- `.coderabbit.yaml`, Comfy Org's settings for its review bot, is deleted.
- The whole `.github` folder is deleted: Comfy Org's workflows (the CLA, review bots, merge notices, cloud and desktop dispatch, release webhooks, backports, their GPU runners and their portable releases), issue templates and scripts. The overlay puts this project's three workflows in its place: `opennodes-ci.yml`, `opennodes-sync.yml` and `opennodes-portable.yml`. A sync never changes a workflow file, which GitHub does not let a workflow's own token push.

A new document for this fork goes in `strip/overlay/` at the path it should have in the tree. An upstream update cannot bring ComfyUI's version back: `apply.py` copies the overlay again and `check.py` fails if a copy differs.

### Pieces

| Piece | Removes |
|---|---|
| `01-partner-nodes` | Loading of the partner nodes, `--disable-partner-nodes`, `--disable-api-nodes`, `--comfy-api-base` |
| `02-cloud-deploy` | Deploy to cloud routes and its server feature flag, the platform URL overrides in `/features` |
| `03-agent-host` | The agent host and `--enable-agent` |
| `04-product-tips` | Console tips for Comfy Org products and `--disable-product-tips` |
| `05-paid-inputs` | The account token, API key and usage source hidden inputs, the API node flag, price badges |
| `06-signin-flags` | The sign-in, telemetry and partner feature flags |
| `07-tests` | Tests of the above |
| `08-frontend` | Loading the frontend from ComfyUI's pip package, `--front-end-version` and the download of frontend releases from GitHub, and their tests. The server serves `opennodes/web`, and loads templates from the template packages that are installed |
| `09-portable` | The portable's `ComfyUI` folder, now `OpenNodesUI`, in the launchers, updater and readmes. The launchers pass `--enable-manager`; the updater also installs `manager_requirements.txt` when it changes; the update scripts are named `update_opennodesui*.bat`. `strip/piece_portable.py` writes it |
| `10-names` | The save prefix of the default workflow the server hands a new user, `OpenNodes` as the save nodes' own default, and the first line of `extra_model_paths.yaml.example`. `strip/piece_names.py` writes it and `11-ignore` |
| `11-ignore` | Agent and editor folders in `.gitignore`, so a contributor's own copies stay out of the repository |
| `12-compat` | `import opennodes.compat` as the first line of `main.py`; see compat above |

The hidden inputs that carry the prompt, unique id, PNG info, dynamic prompt and execution list are untouched.

MCP control is untouched. Comfy MCP is a separate package that drives the server through its ordinary HTTP API. The `local_mcp_connect` feature flag stays, and the server still records the `Comfy-Usage-Source` header on a job so a client can tell an agent ran it.

### When a piece stops applying

1. Start from a clean upstream tree and run `apply.py`. It applies the pieces before the broken one and stops.
2. Stage what applied: `git add -u`.
3. Make the broken piece's removal by hand.
4. Write it back: `git diff --diff-filter=M > opennodes/strip/pieces/<piece>.patch`.
5. Stage again and run `apply.py` for the remaining pieces, then `check.py`.
