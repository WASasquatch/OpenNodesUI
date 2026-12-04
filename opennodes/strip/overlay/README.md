<div align="center">

<picture>
<source media="(prefers-color-scheme: dark)" srcset="opennodes/readme/banner-dark.png">
<img src="opennodes/readme/banner-light.png" alt="OpenNodes UI">
</picture>

# OpenNodes UI

**ComfyUI's inference engine and node editor on your own machine, with nothing to sign in to and nothing to pay for.**<br>
No commercial nodes · no partner nodes · no login · no telemetry · Open Manager built in

![OpenNodes UI](https://img.shields.io/badge/OpenNodes-UI-lightgrey) ![ComfyUI](https://img.shields.io/badge/ComfyUI-Fork-lightgrey) ![Licence](https://img.shields.io/badge/Licence-GPL--3.0-lightgrey) [![Download](https://img.shields.io/badge/Download-Windows_portable-lightgrey)](https://github.com/WASasquatch/OpenNodesUI/releases/latest) [![Discord](https://img.shields.io/badge/Discord-Open_Nodes-lightgrey?logo=discord&logoColor=white)](https://discord.gg/y7FRDaNNun)

### Join [Open Nodes on Discord](https://discord.gg/y7FRDaNNun) for help, release news and node development.

**[What you get](#what-you-get)** · **[What is left out](#what-is-left-out)** · **[Beside ComfyUI](#beside-comfyui)** · **[Models](#models-it-runs)** · **[Run it](#run-it)** · **[Notice](NOTICE.md)**

<sub>**[Download the Windows portable](https://github.com/WASasquatch/OpenNodesUI/releases/latest)** or [run it from source](#run-it).</sub>

</div>

---

<table>
<tr>
<td width="50%"><img src="opennodes/readme/editor.jpg" alt="The node editor, with OM Nodes and the taskbar"></td>
<td width="50%"><img src="opennodes/readme/desktop.jpg" alt="Desktop Mode, with Open Manager's Node Discovery open"></td>
</tr>
<tr>
<td align="center"><sub><b>The node editor:</b> ComfyUI's, with no account button and no cloud button</sub></td>
<td align="center"><sub><b>Desktop Mode:</b> Open Manager's Node Discovery in a window</sub></td>
</tr>
</table>

---

<div align="center">

## What you get

<table>
<tr>
<td width="33%" align="center" valign="top">

<img src="opennodes/readme/icons/inference.svg" width="64" alt=""><br>
**ComfyUI inference**<br>
ComfyUI's engine, tracked commit by commit and left as upstream wrote it. The same models, samplers and nodes.

</td>
<td width="33%" align="center" valign="top">

<img src="opennodes/readme/icons/packs.svg" width="64" alt=""><br>
**Your workflows and packs**<br>
ComfyUI workflows load as they are. ComfyUI custom node packs install and run unchanged.

</td>
<td width="33%" align="center" valign="top">

<img src="opennodes/readme/icons/local.svg" width="64" alt=""><br>
**Local by design**<br>
No account and no hosted service. It goes online to install packs, download models and look up the size of models a workflow is missing. With the models on disk, no network is needed.

</td>
</tr>
<tr>
<td align="center" valign="top">

<img src="opennodes/readme/icons/manager.svg" width="64" alt=""><br>
**Open Manager built in**<br>
Packs, models, downloads and memory in one manager, in place of ComfyUI-Manager.<br>
<sub>[Open Manager](https://github.com/WASasquatch/open-manager-comfyui)</sub>

</td>
<td align="center" valign="top">

<img src="opennodes/readme/icons/desktop.svg" width="64" alt=""><br>
**Desktop Mode and a taskbar**<br>
Files, notes, outputs and programs on a tab of their own, served by the same server. On from the start.

</td>
<td align="center" valign="top">

<img src="opennodes/readme/icons/nodes.svg" width="64" alt=""><br>
**OM Nodes**<br>
Nodes 2.0 at classic node sizes and layout. The default node style.

</td>
</tr>
</table>

---

## What is left out

<table>
<tr>
<td width="33%" align="center" valign="top">

<img src="opennodes/readme/icons/no-commercial.svg" width="64" alt=""><br>
**No commercial nodes**<br>
No paid API nodes, price badges, credits or billing.

</td>
<td width="33%" align="center" valign="top">

<img src="opennodes/readme/icons/no-partner.svg" width="64" alt=""><br>
**No partner nodes**<br>
The partner node library and its API clients are removed, not switched off by a flag.

</td>
<td width="33%" align="center" valign="top">

<img src="opennodes/readme/icons/no-login.svg" width="64" alt=""><br>
**No login**<br>
No account, no sign-in dialog, no user tab and no API key fields.

</td>
</tr>
<tr>
<td align="center" valign="top">

<img src="opennodes/readme/icons/no-telemetry.svg" width="64" alt=""><br>
**No telemetry**<br>
Mixpanel, PostHog, Datadog, Customer.io, Sentry, Firebase and Stripe are out of the interface.

</td>
<td align="center" valign="top">

<img src="opennodes/readme/icons/no-cloud.svg" width="64" alt=""><br>
**No cloud**<br>
No Comfy Cloud button, cloud deploy, workflow sharing or agent host.

</td>
<td align="center" valign="top">

<img src="opennodes/readme/icons/no-tips.svg" width="64" alt=""><br>
**No product tips**<br>
No product tips, release popups or surveys.

</td>
</tr>
</table>

---

## Beside ComfyUI

| | ComfyUI | OpenNodes UI |
|:---|:---:|:---:|
| Inference engine, model support and samplers | <img src="opennodes/readme/icons/yes.svg" width="18" alt="yes"> | <img src="opennodes/readme/icons/yes.svg" width="18" alt="yes"> the same code |
| Workflows and custom node packs | <img src="opennodes/readme/icons/yes.svg" width="18" alt="yes"> | <img src="opennodes/readme/icons/yes.svg" width="18" alt="yes"> |
| Local API and local MCP control | <img src="opennodes/readme/icons/yes.svg" width="18" alt="yes"> | <img src="opennodes/readme/icons/yes.svg" width="18" alt="yes"> |
| Partner and API nodes | <img src="opennodes/readme/icons/yes.svg" width="18" alt="yes"> | <img src="opennodes/readme/icons/no.svg" width="18" alt="no"> |
| Sign-in, API keys and credits | <img src="opennodes/readme/icons/yes.svg" width="18" alt="yes"> | <img src="opennodes/readme/icons/no.svg" width="18" alt="no"> |
| Analytics and error reporting libraries in the interface | <img src="opennodes/readme/icons/yes.svg" width="18" alt="yes"> | <img src="opennodes/readme/icons/no.svg" width="18" alt="no"> |
| Cloud button, cloud deploy and agent host | <img src="opennodes/readme/icons/yes.svg" width="18" alt="yes"> | <img src="opennodes/readme/icons/no.svg" width="18" alt="no"> |
| Product tips and release popups | <img src="opennodes/readme/icons/yes.svg" width="18" alt="yes"> | <img src="opennodes/readme/icons/no.svg" width="18" alt="no"> |
| Manager | ComfyUI-Manager | Open Manager |
| Desktop Mode, taskbar and OM Nodes | with Open Manager installed | on from the start |
| Runs with no network | <img src="opennodes/readme/icons/yes.svg" width="18" alt="yes"> `--offline` turns the paid nodes off | <img src="opennodes/readme/icons/yes.svg" width="18" alt="yes"> nothing to turn off |

---

## Models it runs

The engine is ComfyUI's, so the list is ComfyUI's.

</div>

| Kind | Models |
|:---|:---|
| Image | Stable Diffusion 1.5, SDXL, SD3.5, Flux.1, Flux.2, Qwen Image, Z-Image, Hunyuan Image 2.1, HiDream, Lumina Image 2.0, Chroma, Anima, LongCat Image, Ideogram 4, Krea 2, MageFlow, Microsoft Lens, PixelDiT, Kandinsky 5, Ernie Image, Moss Image |
| Image editing | Flux Kontext, Flux.2 Klein, Qwen Image Edit, HiDream E1.1 and O1, OmniGen2, Boogu, JoyImage Edit, MageFlow Edit, LongCat Image Edit, Fibo 2.0, Flux 3 image klein |
| Video | Wan 2.1 and 2.2, LTX-Video 2 and 2.3, HunyuanVideo 1.5, Kandinsky 5 Video, CogVideoX, Cosmos Predict2, Bernini-R, SCAIL 2, Mochi |
| Audio and video | MiniMax H3, LTX-AV |
| Audio | ACE-Step 1.5, Stable Audio 3, MiniMax Music 3, Yue 2 |
| 3D and vision | Hunyuan3D 2.1, TripoSplat, SeedVR2, SUPIR, Depth Anything 3, MoGe, SAM 3 and 3.1, RT-DETRv4, BiRefNet |
| Text | Gemma 3 and 4, Qwen3, Qwen3.5, Qwen3-VL |

Checkpoints or separate diffusion models, VAEs, text encoders, LoRAs, ControlNets, adapters and upscalers. Quantized models: [QUANTIZATION.md](QUANTIZATION.md).

---

<div align="center">

## Run it

</div>

**Windows portable.** Download the archive for your GPU from the [latest release](https://github.com/WASasquatch/OpenNodesUI/releases/latest), extract it with [7-Zip](https://7-zip.org) and run its `run_<gpu>_gpu.bat`. Python, PyTorch, OpenNodes UI and Open Manager are inside it.

| Archive | For |
|---|---|
| `OpenNodesUI_windows_portable_nvidia.7z` | NVIDIA, CUDA 13.0 |
| `OpenNodesUI_windows_portable_nvidia_cu126.7z` | Older NVIDIA cards and drivers, CUDA 12.6 |
| `OpenNodesUI_windows_portable_nvidia_arm64.7z` | NVIDIA on Windows on Arm |
| `OpenNodesUI_windows_portable_amd.7z` | AMD Radeon RX 7000 and RX 9000, Ryzen AI 300 and Ryzen AI Max, ROCm 7.2 |
| `OpenNodesUI_windows_portable_intel.7z` | Intel Arc and Core Ultra, XPU |

`update\update_opennodesui.bat` updates OpenNodes UI and Open Manager; its first run also adds the template previews, which the download leaves out to stay small.

**From source.** Python 3.12 to 3.14, and a PyTorch build for your hardware. [docs/installation.md](docs/installation.md) has the PyTorch command for each kind of GPU.

```sh
git clone https://github.com/WASasquatch/OpenNodesUI.git
cd OpenNodesUI
python -m venv .venv
.venv/bin/pip install torch torchvision torchaudio
.venv/bin/pip install -r requirements.txt
.venv/bin/pip install -r manager_requirements.txt
.venv/bin/python main.py --enable-manager
```

On Windows the commands live in `.venv\Scripts\`.

**The interface** ships in this repository, in `opennodes/web`, and is served from there. Nothing in `requirements.txt` installs a frontend. To run a build of your own, add `--front-end-root <its folder>`.

**Models** go in `models/`. To use models stored elsewhere, copy `extra_model_paths.yaml.example` to `extra_model_paths.yaml` and edit it.

<div align="center">

## Documentation

</div>

| Topic | Where |
|:---|:---|
| Installing on each kind of hardware | [docs/installation.md](docs/installation.md), ComfyUI's notes, which apply here |
| Nodes, workflows, shortcuts and launch flags | [docs.comfy.org](https://docs.comfy.org), ComfyUI's documentation |
| Quantized models | [QUANTIZATION.md](QUANTIZATION.md) |
| Packs, models, Desktop Mode and OM Nodes | [Open Manager](https://github.com/WASasquatch/open-manager-comfyui#readme) |
| How this fork is made from ComfyUI and how it is updated | [opennodes/README.md](opennodes/README.md) |
| Where the code comes from and what was changed | [NOTICE.md](NOTICE.md) |
| Contributing and security reports | [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md) |

<div align="center">

<sub>**OpenNodes UI** is a modified version of ComfyUI. It is not affiliated with, endorsed by or supported by Comfy Org or the ComfyUI authors.</sub>

---

**[Discord](https://discord.gg/y7FRDaNNun)** · **[Licence: GPL-3.0](LICENSE)** · **[Notice](NOTICE.md)**

</div>
