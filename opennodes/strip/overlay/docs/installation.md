# Installing OpenNodes UI

This is the long form install reference: every GPU vendor, every accelerator, and the
post-install options that are easy to miss.

Visit the [README](../README.md#run-it) for a condensed version of the install options.

## Contents

- [Manual install (Windows, Linux)](#manual-install-windows-linux)
  - [NVIDIA](#nvidia)
  - [AMD GPUs (Linux)](#amd-gpus-linux)
  - [AMD GPUs (Windows, ROCm 10.0)](#amd-gpus-windows-rocm-100)
  - [Intel GPUs (Windows and Linux)](#intel-gpus-windows-and-linux)
  - [Apple Mac silicon](#apple-mac-silicon)
  - [Huawei Ascend NPUs](#huawei-ascend-npus)
  - [Cambricon MLUs](#cambricon-mlus)
  - [Iluvatar Corex](#iluvatar-corex)
  - [Dependencies](#dependencies)
- [Windows Portable](#windows-portable)
- [Open Manager](#open-manager)
- [Running](#running)
- [Sharing models with another UI](#sharing-models-with-another-ui)
- [High-quality previews](#high-quality-previews)
- [TLS/SSL](#tlsssl)

## Manual install (Windows, Linux)

Python 3.12 to 3.14. Python 3.13 is the best supported. Python 3.14 works but some custom
nodes may have issues; its free threaded variant works but some dependencies will enable
the GIL, so it is not fully supported. If you have trouble with some custom node
dependencies on 3.13 you can try 3.12.

torch 2.7 is minimally supported but using a newer version is extremely recommended.
Using a cu130 or above version of pytorch is required on Nvidia 20 series and above. Some
features and optimizations might only work on newer versions. We generally recommend
using the latest major version of pytorch with the latest cuda version unless it is less
than 2 weeks old. If your pytorch is more than 6 months old, please update it.

### Instructions

Git clone this repo:

```
git clone https://github.com/WASasquatch/OpenNodesUI.git
```

Put your SD checkpoints (the huge ckpt/safetensors files) in: `models/checkpoints`

Put your VAE in: `models/vae`

Then install PyTorch for your hardware using the relevant section below, install the
[dependencies](#dependencies), and launch with `python main.py --enable-manager`.

### NVIDIA

Nvidia users should install stable pytorch using this command:

```
pip install torch torchvision torchaudio --extra-index-url https://download.pytorch.org/whl/cu130
```

This is the command to install pytorch nightly instead which might have performance
improvements:

```
pip install --pre torch torchvision torchaudio --index-url https://download.pytorch.org/whl/nightly/cu132
```

#### Troubleshooting

If you get the "Torch not compiled with CUDA enabled" error, uninstall torch with:

```
pip uninstall torch
```

Then install it again with the stable command from above:

```
pip install torch torchvision torchaudio --extra-index-url https://download.pytorch.org/whl/cu130
```

### AMD GPUs (Linux)

AMD users can install rocm and pytorch with pip if you don't have it already installed,
this is the command to install the stable version:

```
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/rocm7.2
```

This is the command to install the nightly with ROCm 7.2 which might have some
performance improvements:

```
pip install --pre torch torchvision torchaudio --index-url https://download.pytorch.org/whl/nightly/rocm7.2
```

### AMD GPUs (Windows, ROCm 10.0)

Use AMD's [multi-architecture PyTorch packages](https://rocm.docs.amd.com/projects/ai-ecosystem/en/latest/frameworks/pytorch/install.html).
The `device-*` extras install your GPU's kernels and the matching ROCm runtime
automatically; a separate HIP SDK installation is not needed.

Use Windows 11, a current [AMD graphics driver](https://www.amd.com/en/support/download/drivers.html),
and 64-bit Python 3.13.

The install command below uses `device-all` to install kernels for all supported GPUs. To
reduce download size and disk usage, optionally replace **both** occurrences of
`device-all` with the target for your GPU:

| GPU | Device extra |
| --- | --- |
| RX 9070 / XT, Radeon AI PRO R9700 | `device-gfx1201` |
| RX 9060 / XT | `device-gfx1200` |
| RX 7900 XT / XTX | `device-gfx1100` |
| RX 7700 XT / 7800 XT | `device-gfx1101` |
| RX 7600 / XT | `device-gfx1102` |
| Ryzen AI Max / Max+ (Strix Halo) | `device-gfx1151` |

**Note:** This table only lists examples. A GPU missing from it may still be supported:
supported architectures include RDNA 2, RDNA 3, RDNA 3.5, and RDNA 4. Keep `device-all`
to install kernels for all supported targets. For other models, see AMD's
[GPU target table](https://github.com/ROCm/TheRock/blob/main/RELEASES.md#gfx-target-lookup-table)
and [ROCm compatibility matrix](https://rocm.docs.amd.com/en/docs-10.0.0/compatibility/compatibility-matrix.html).

**ROCm 10.0.0 with PyTorch 2.13:**

```bat
pip install --index-url https://stable.repo.amd.com/rocm/whl-next/ "torch[device-all]==2.13.0+rocm10.0.0" "torchvision[device-all]==0.28.0+rocm10.0.0" "torchaudio==2.11.0.2+rocm10.0.0"
```

### Intel GPUs (Windows and Linux)

Intel Arc GPU users can install native PyTorch with torch.xpu support using pip. More
information can be found [here](https://pytorch.org/docs/main/notes/get_start_xpu.html).

To install PyTorch xpu, use the following command:

```
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/xpu
```

This is the command to install the Pytorch xpu nightly which might have some performance
improvements:

```
pip install --pre torch torchvision torchaudio --index-url https://download.pytorch.org/whl/nightly/xpu
```

See also [Intel GPU issues](https://docs.comfy.org/troubleshooting/overview#intel-gpu-issues)
in ComfyUI's troubleshooting docs.

### Apple Mac silicon

You can install OpenNodes UI in Apple Mac silicon (M1, M2, M3 or M4) with any recent macOS
version.

1. Install pytorch nightly. For instructions, read the
   [Accelerated PyTorch training on Mac](https://developer.apple.com/metal/pytorch/)
   Apple Developer guide (make sure to install the latest pytorch nightly).
2. Follow the [manual installation](#manual-install-windows-linux) instructions above.
3. Install the [dependencies](#dependencies).
4. Launch OpenNodes UI by running `python main.py --enable-manager`.

> **Note**: Remember to add your models, VAE, LoRAs etc. to the corresponding folders
> under `models`, as discussed in [manual installation](#manual-install-windows-linux).

### Huawei Ascend NPUs

For models compatible with Huawei Ascend Extension for PyTorch (torch_npu). To get started,
ensure your environment meets the prerequisites outlined on the
[installation](https://ascend.github.io/docs/sources/ascend/quick_install.html) page.
Here's a step-by-step guide tailored to your platform and installation method:

1. Begin by installing the recommended or newer kernel version for Linux as specified in
   the Installation page of torch-npu, if necessary.
2. Proceed with the installation of Ascend Basekit, which includes the driver, firmware,
   and CANN, following the instructions provided for your specific platform.
3. Next, install the necessary packages for torch-npu by adhering to the platform-specific
   instructions on the [Installation](https://ascend.github.io/docs/sources/pytorch/install.html#pytorch) page.
4. Finally, adhere to the [manual installation](#manual-install-windows-linux) guide for
   Linux. Once all components are installed, you can run OpenNodes UI as described earlier.

### Cambricon MLUs

For models compatible with Cambricon Extension for PyTorch (torch_mlu). Here's a
step-by-step guide tailored to your platform and installation method:

1. Install the Cambricon CNToolkit by adhering to the platform-specific instructions on
   the [Installation](https://www.cambricon.com/docs/sdk_1.15.0/cntoolkit_3.7.2/cntoolkit_install_3.7.2/index.html) page.
2. Next, install the PyTorch(torch_mlu) following the instructions on the
   [Installation](https://www.cambricon.com/docs/sdk_1.15.0/cambricon_pytorch_1.17.0/user_guide_1.9/index.html) page.
3. Launch OpenNodes UI by running `python main.py --enable-manager`.

### Iluvatar Corex

For models compatible with Iluvatar Extension for PyTorch. Here's a step-by-step guide
tailored to your platform and installation method:

1. Install the Iluvatar Corex Toolkit by adhering to the platform-specific instructions on
   the [Installation](https://support.iluvatar.com/#/DocumentCentre?id=1&nameCenter=2&productId=520117912052801536) page.
2. Launch OpenNodes UI by running `python main.py --enable-manager`.

### Dependencies

Install the dependencies by opening your terminal inside the OpenNodesUI folder and:

```
pip install -r requirements.txt -r manager_requirements.txt
```

`manager_requirements.txt` installs Open Manager. Nothing in `requirements.txt` installs a
frontend: the interface ships in `opennodes/web` and is served from there. To serve
another build, add `--front-end-root <its folder>`.

## Windows Portable

There is a portable standalone build for Windows, with a version for each GPU. Python,
PyTorch, OpenNodes UI and Open Manager are inside it. Any of them will also run on your
CPU alone.

Download the archive for your GPU from
the [latest release](https://github.com/WASasquatch/OpenNodesUI/releases/latest):

| Archive | For |
|---|---|
| `OpenNodesUI_windows_portable_nvidia.7z` | NVIDIA, CUDA 13.0 |
| `OpenNodesUI_windows_portable_nvidia_cu126.7z` | Older NVIDIA cards and drivers, CUDA 12.6 |
| `OpenNodesUI_windows_portable_nvidia_arm64.7z` | NVIDIA on Windows on Arm |
| `OpenNodesUI_windows_portable_amd.7z` | AMD Radeon RX 7000 and RX 9000, Ryzen AI 300 and Ryzen AI Max, ROCm 7.2 |
| `OpenNodesUI_windows_portable_intel.7z` | Intel Arc and Core Ultra, XPU |

Extract it with [7-Zip](https://7-zip.org) and run its `run_<gpu>_gpu.bat`. For smaller
models you normally only need to put the checkpoints (the huge ckpt/safetensors files) in
`OpenNodesUI\models\checkpoints`, but many of the larger models have multiple files. Make
sure to follow the instructions to know which subfolder to put them in under
`OpenNodesUI\models\`.

If you have trouble extracting it, right click the file -> properties -> unblock.

To update, run `update\update_opennodesui.bat`. It updates OpenNodes UI and Open Manager;
its first run also adds the template previews, which the download leaves out to stay
small.

To run on your CPU alone, the NVIDIA builds ship `advanced\run_cpu.bat`. The AMD and
Intel builds have no CPU launcher, so open a terminal in the extracted folder and run:

```
.\python_embeded\python.exe -s OpenNodesUI\main.py --cpu --windows-standalone-build --enable-manager
```

The NVIDIA build comes with python 3.13 and pytorch cuda 13.0. Update your NVIDIA drivers
if it doesn't start.

## Open Manager

[Open Manager](https://github.com/WASasquatch/open-manager-comfyui#readme) is the bundled
manager: packs, models, downloads and memory, and Desktop Mode. It is installed by
`manager_requirements.txt` and loads with `--enable-manager`. The portable launchers pass
it.

| Flag | Description |
|------|-------------|
| `--enable-manager` | Load Open Manager |
| `--disable-manager-ui` | Leave out Open Manager's panel and routes; installs queued for the next start still run (requires `--enable-manager`) |

## Running

```
python main.py --enable-manager
```

`python main.py --help` lists every launch option.

### For AMD cards not officially supported by ROCm

Try running it with this command if you have issues:

For 6700, 6600 and maybe other RDNA2 or older:

```
HSA_OVERRIDE_GFX_VERSION=10.3.0 python main.py --enable-manager
```

For AMD 7600 and maybe other RDNA3 cards:

```
HSA_OVERRIDE_GFX_VERSION=11.0.0 python main.py --enable-manager
```

### AMD ROCm tips

You can try setting this env variable `PYTORCH_TUNABLEOP_ENABLED=1` which might speed
things up at the cost of a very slow initial run.

## Sharing models with another UI

See the [config file](../extra_model_paths.yaml.example) to set the search paths for
models. In the Windows portable you can find this file in the OpenNodesUI directory.
Rename this file to `extra_model_paths.yaml` and edit it with your favorite text editor.

## High-quality previews

Use `--preview-method auto` to enable previews.

The default installation includes a fast latent preview method that's low-resolution. To
enable higher-quality previews with [TAESD](https://github.com/madebyollin/taesd),
download the [taesd_decoder.pth, taesdxl_decoder.pth, taesd3_decoder.pth and
taef1_decoder.pth](https://github.com/madebyollin/taesd/) and place them in the
`models/vae_approx` folder. The Windows portable already ships them. Once they're
installed, restart OpenNodes UI and launch it with `--preview-method taesd` to enable
high-quality previews.

## TLS/SSL

Generate a self-signed certificate (not appropriate for shared/production use) and key by
running the command:

```
openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -sha256 -days 3650 -nodes -subj "/C=XX/ST=StateName/L=CityName/O=CompanyName/OU=CompanySectionName/CN=CommonNameOrHostname"
```

Use `--tls-keyfile key.pem --tls-certfile cert.pem` to enable TLS/SSL, the app will now be
accessible with `https://...` instead of `http://...`.

> Note: Windows users can use [alexisrolland/docker-openssl](https://github.com/alexisrolland/docker-openssl)
> or one of the [3rd party binary distributions](https://wiki.openssl.org/index.php/Binaries)
> to run the command example above.
>
> If you use a container, note that the volume mount `-v` can be a relative path so
> `... -v ".\:/openssl-certs" ...` would create the key & cert files in the current
> directory of your command prompt or powershell terminal.
