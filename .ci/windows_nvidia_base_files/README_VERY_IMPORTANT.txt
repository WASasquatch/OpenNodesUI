HOW TO RUN:

if you have a NVIDIA gpu:

run_nvidia_gpu.bat

if you want to enable the fast fp16 accumulation (faster for fp16 models with slightly less quality):

advanced\run_nvidia_gpu_fast_fp16_accumulation.bat


To run it in slow CPU mode:

advanced\run_cpu.bat



IF YOU GET A RED ERROR IN THE UI MAKE SURE YOU HAVE A MODEL/CHECKPOINT IN: OpenNodesUI\models\checkpoints

You can download the stable diffusion 1.5 one from: https://huggingface.co/Comfy-Org/stable-diffusion-v1-5-archive/blob/main/v1-5-pruned-emaonly-fp16.safetensors


RECOMMENDED WAY TO UPDATE:
To update OpenNodes UI: update\update_opennodesui.bat



To update OpenNodes UI with the python dependencies, note that you should ONLY run this if you have issues with python dependencies.
update\update_opennodesui_and_python_dependencies.bat


TO SHARE MODELS BETWEEN OPENNODES UI AND ANOTHER UI:
In the OpenNodesUI directory you will find a file: extra_model_paths.yaml.example
Rename this file to: extra_model_paths.yaml and edit it with your favorite text editor.
