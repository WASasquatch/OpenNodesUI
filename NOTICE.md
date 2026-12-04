# Notice

OpenNodes UI is a modified version of ComfyUI. This file says where the code comes from, what was changed and under which licences it is distributed.

## ComfyUI

| | |
|---|---|
| Source | https://github.com/comfyanonymous/ComfyUI |
| Authors | comfyanonymous and the ComfyUI contributors |
| Licence | GNU General Public License v3.0, in [LICENSE](LICENSE) |

This repository is ComfyUI with changes made by the OpenNodes UI project, starting on 2 December 2026. The whole work is distributed under the GNU General Public License v3.0.

What was changed:

- Removed: the partner and API nodes, cloud deploy, the agent host, product tips, the account token and API key inputs, price badges, and the sign-in, telemetry and partner feature flags
- Removed: loading the interface from the `comfyui-frontend-package` pip package, and the `--front-end-version` flag that downloads frontend releases from GitHub
- Replaced: the interface, which is the OpenNodes UI frontend, itself a modified version of ComfyUI's frontend (https://github.com/Comfy-Org/ComfyUI_frontend, GPL-3.0). Its build is in `opennodes/web`; its source and its own notice are in the OpenNodes UI frontend repository
- Replaced: the bundled manager, which is Open Manager
- Removed: the media of the partner node templates, by installing the template packages one by one without `comfyui-workflow-templates-media-api`
- Changed: the strings the server shows that name the product say OpenNodes UI; the default file name prefix of the save nodes and of the default workflow is OpenNodes
- Changed: the Windows portable's launchers, updater and readmes in `.ci/`, which use the folder `OpenNodesUI`, start Open Manager and keep it updated
- Replaced: Comfy Org's GitHub workflows, issue templates and scripts, such as the CLA, review bots, merge notices, cloud and desktop dispatches, release webhooks and their portable releases, by this project's CI, upstream sync and portable release workflows
- Replaced: this file, the README, and the contributing and security notes
- Added: the `opennodes/` folder, including a compatibility module that keeps the removed names custom node packs use, with no behaviour

The exact record is in `opennodes/strip/`: `manifest.json` lists every deleted path and every replaced requirement, `pieces/` holds every edit to a ComfyUI file, and `overlay/` holds every replaced file. A file outside `opennodes/` that none of those name is ComfyUI's, unmodified.

OpenNodes UI is not affiliated with, endorsed by or supported by Comfy Org or the ComfyUI authors. The name ComfyUI is used here only to say where the code comes from and what it is compatible with. Problems with OpenNodes UI are not ComfyUI's to answer: report them to this project.

## Software installed with it

| Package | Licence | Role |
|---|---|---|
| Open Manager (`comfyui-open-manager`) | MIT | Pack and model manager, from `manager_requirements.txt` |
| comfy-aimdo | GPL-3.0 | Dynamic VRAM management, required by the engine |
| comfy-kitchen | Apache-2.0 | Quantized operations and attention kernels, required by the engine |

Every other dependency is listed in `requirements.txt` and is installed from its own distribution under its own licence.

The Windows portable also carries Python's embeddable build (Python Software Foundation License), PyTorch and every package above, each with its licence in its folder under `python_embeded`, and the TAESD preview decoders in `models/vae_approx` (MIT, https://github.com/madebyollin/taesd).

## Artwork

The OpenNodes UI mark, the README banner and the icons in `opennodes/readme/` are this project's own and are distributed with it under the same licence. The banner's lettering is set in Poppins, by Indian Type Foundry and Jonny Pinhorn, used under the SIL Open Font License 1.1.