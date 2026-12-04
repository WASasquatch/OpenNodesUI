param(
    [Parameter(Mandatory)][string]$Source,
    [Parameter(Mandatory)][string]$Out,
    [ValidateSet("nvidia", "nvidia_cu126", "nvidia_arm64", "amd", "intel")][string]$Target = "nvidia",
    [string]$Python = "",
    [string]$Label = "opennodes-portable",
    [switch]$DropTemplateMedia,
    [switch]$Archive,
    [switch]$Test
)

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"

$Targets = @{
    "nvidia"       = @{
        Gpu = "nvidia"; Python = "3.13.14"; Arch = "amd64"
        Torch = @("torch", "torchvision", "torchaudio", "--index-url", "https://download.pytorch.org/whl/cu130")
        Check = "(torch.version.cuda or '').startswith('13.0')"
    }
    "nvidia_cu126" = @{
        Gpu = "nvidia"; Python = "3.12.10"; Arch = "amd64"
        Torch = @("torch", "torchvision", "torchaudio", "--index-url", "https://download.pytorch.org/whl/cu126")
        Check = "(torch.version.cuda or '').startswith('12.6')"
    }
    "nvidia_arm64" = @{
        Gpu = "nvidia"; Python = "3.14.8"; Arch = "arm64"
        Torch = @("--pre", "--extra-index-url", "https://pypi.nvidia.com/nvtorch_oot_nightly", "torch", "torchvision", "torchaudio")
        Check = "torch.version.cuda is not None"
    }
    "amd"          = @{
        Gpu = "amd"; Python = "3.12.10"; Arch = "amd64"
        Torch = @("--index-url", "https://stable.repo.amd.com/rocm/whl-next/", "torch[device-all]==2.13.0+rocm10.0.0",
                  "torchvision[device-all]==0.28.0+rocm10.0.0", "torchaudio==2.11.0.2+rocm10.0.0")
        Check = "getattr(torch.version, 'hip', None) is not None"
    }
    "intel"        = @{
        Gpu = "intel"; Python = "3.13.14"; Arch = "amd64"
        Torch = @("torch", "torchvision", "torchaudio", "--index-url", "https://download.pytorch.org/whl/xpu")
        Check = "'+xpu' in torch.__version__"
    }
}
$spec = $Targets[$Target]
if (-not $Python) { $Python = $spec.Python }
$Arch = $spec.Arch
$Gpu = $spec.Gpu

function Invoke-Native {
    param([string]$Exe, [string[]]$Arguments, [string]$Where = (Get-Location).Path)
    Push-Location $Where
    try {
        & $Exe @Arguments
        if ($LASTEXITCODE -ne 0) { throw "$Exe $($Arguments -join ' ') exited with $LASTEXITCODE" }
    } finally {
        Pop-Location
    }
}

function Get-Cached {
    param([string]$Url, [string]$Name)
    $path = Join-Path $script:Cache $Name
    if (-not (Test-Path $path)) {
        Invoke-WebRequest -Uri $Url -OutFile "$path.part"
        Move-Item "$path.part" $path
    }
    return $path
}

function Write-Crlf {
    param([string]$Path, [string[]]$Lines)
    [System.IO.File]::WriteAllText($Path, (($Lines -join "`r`n") + "`r`n"), [System.Text.Encoding]::ASCII)
}

$Source = (Resolve-Path $Source).Path
New-Item -ItemType Directory -Force $Out | Out-Null
$Out = (Resolve-Path $Out).Path
$script:Cache = Join-Path $Out "cache"
New-Item -ItemType Directory -Force $script:Cache | Out-Null

$name = "OpenNodesUI_windows_portable"
$root = Join-Path $Out $name
if (Test-Path $root) { throw "$root already exists" }
New-Item -ItemType Directory $root | Out-Null
$app = Join-Path $root "OpenNodesUI"
$embedded = Join-Path $root "python_embeded"
$interpreter = Join-Path $embedded "python.exe"

Write-Host "target   $Target"
Write-Host "copy     $Source"
robocopy $Source $app /E /XD __pycache__ .pytest_cache .ruff_cache /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { throw "robocopy exited with $LASTEXITCODE" }
foreach ($required in @("main.py", "requirements.txt", "manager_requirements.txt", "opennodes\web\index.html")) {
    if (-not (Test-Path (Join-Path $app $required))) { throw "$Source has no $required" }
}

Write-Host "python   $Python $Arch"
$minor = $Python.Split(".")[1]
Expand-Archive (Get-Cached "https://www.python.org/ftp/python/$Python/python-$Python-embed-$Arch.zip" "python-$Python-embed-$Arch.zip") $embedded
$pth = Join-Path $embedded "python3$minor._pth"
Write-Crlf $pth (@("../OpenNodesUI") + (Get-Content $pth) + @("import site"))
Invoke-Native $interpreter -Arguments @((Get-Cached "https://bootstrap.pypa.io/get-pip.py" "get-pip.py"), "--no-warn-script-location")

Write-Host "packages setuptools, wheel"
Invoke-Native $interpreter -Arguments @("-s", "-m", "pip", "install", "--no-warn-script-location", "setuptools", "wheel")
Write-Host "packages $($spec.Torch -join ' ')"
Invoke-Native $interpreter -Arguments (@("-s", "-m", "pip", "install", "--no-warn-script-location", "--no-build-isolation") + $spec.Torch)
Write-Host "packages requirements.txt, manager_requirements.txt"
Invoke-Native $interpreter -Arguments @("-s", "-m", "pip", "install", "--no-warn-script-location",
    "-r", (Join-Path $app "requirements.txt"), "-r", (Join-Path $app "manager_requirements.txt"), "pygit2")
$torch = & $interpreter -s -c "import torch; print(torch.__version__, bool($($spec.Check)))"
if ($LASTEXITCODE -ne 0 -or $torch -notmatch " True$") { throw "torch is $torch, not the $Target build" }
Write-Host "packages torch $($torch -replace ' True$', '')"

if ($DropTemplateMedia) {
    $media = @(Get-Content (Join-Path $app "requirements.txt") |
        ForEach-Object { ($_ -split "==")[0].Trim() } |
        Where-Object { $_ -like "comfyui-workflow-templates-media-*" })
    if ($media.Count) {
        Write-Host "drop     $($media -join ', ')"
        Invoke-Native $interpreter -Arguments (@("-s", "-m", "pip", "uninstall", "-y") + $media)
    }
}

foreach ($lib in @("dnnl.lib", "libprotoc.lib", "libprotobuf.lib")) {
    $path = Join-Path $embedded "Lib\site-packages\torch\lib\$lib"
    if (Test-Path $path) { Remove-Item $path }
}

Write-Host "previews taesd"
$taesd = Join-Path $script:Cache "taesd"
if (-not (Test-Path $taesd)) {
    Invoke-Native "git" @("clone", "--depth", "1", "https://github.com/comfyanonymous/taesd", $taesd)
}
$approx = Join-Path $app "models\vae_approx"
New-Item -ItemType Directory -Force $approx | Out-Null
Copy-Item (Join-Path $taesd "*.safetensors") $approx

Write-Host "launch   $Gpu launchers and update\"
$update = Join-Path $root "update"
New-Item -ItemType Directory $update | Out-Null
Copy-Item (Join-Path $app ".ci\update_windows\*") $update -Recurse
Copy-Item (Join-Path $app ".ci\windows_$($Gpu)_base_files\*") $root -Recurse
$requirements = "-r ../OpenNodesUI/requirements.txt -r ../OpenNodesUI/manager_requirements.txt"
$torchLine = ($spec.Torch | ForEach-Object { if ($_ -match '[\[\]=]') { "`"$_`"" } else { $_ } }) -join " "
Write-Crlf (Join-Path $update "update_opennodesui_and_python_dependencies.bat") @(
    "@echo off",
    "call update_opennodesui.bat nopause",
    "echo -",
    "echo This will try to update pytorch and all python dependencies.",
    "echo -",
    "echo If you just want to update normally, close this and run update_opennodesui.bat instead.",
    "echo -",
    "pause",
    "..\python_embeded\python.exe -s -m pip install --upgrade setuptools wheel",
    "..\python_embeded\python.exe -s -m pip install --upgrade --no-build-isolation $torchLine",
    "..\python_embeded\python.exe -s -m pip install $requirements pygit2",
    "pause"
)
[System.IO.File]::WriteAllText((Join-Path $app ".comfy_environment"), "$Label`n", [System.Text.Encoding]::ASCII)

$size = (Get-ChildItem $root -Recurse -File | Measure-Object Length -Sum).Sum
Write-Host ("built    {0} ({1:N2} GB)" -f $root, ($size / 1GB))

if ($Archive) {
    $sevenZip = "C:\Program Files\7-Zip\7z.exe"
    $file = Join-Path $Out "$($name)_$Target.7z"
    if (Test-Path $file) { Remove-Item $file }
    Invoke-Native $sevenZip @("a", "-t7z", "-m0=lzma2", "-mx=9", "-mfb=128", "-md=768m", "-ms=on", "-mf=BCJ2", $file, $name) $Out
    Write-Host ("archive  {0} ({1:N2} GB)" -f $file, ((Get-Item $file).Length / 1GB))
}

if ($Test) {
    Write-Host "test     quick start on the CPU"
    Invoke-Native $interpreter -Arguments @("-s", "OpenNodesUI\main.py", "--quick-test-for-ci", "--cpu", "--enable-manager") $root
    if (Test-Path (Join-Path $app ".git")) {
        Write-Host "test     updater"
        Invoke-Native $interpreter -Arguments @("-s", ".\update\update.py", "OpenNodesUI\") $root
    }
}
