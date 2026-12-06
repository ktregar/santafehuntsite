# Renders a filled-in holiday gift card to PDF (US Letter) and a PNG preview.
# Usage:
#   powershell -ExecutionPolicy Bypass -File print\make-gift-card.ps1 -Gift collar -To "Grandma Ruth" -From "Jane" -Message "Merry Christmas!"
# Gift: sponsor-1 | sponsor-3 | sponsor-6 | sponsor-12 | collar | coop | coop-collar | horse | day-sat | day-tue | staff-horse
# Optional: -FromLine "From all of us at the barn" replaces the "With love from ..." line.
# Output: print\gift-cards\<To>-<Gift>.pdf and .png (git-ignored; these hold donors' names).
param(
  [Parameter(Mandatory=$true)][string]$Gift,
  [Parameter(Mandatory=$true)][string]$To,
  [string]$From = "",
  [string]$Message = "",
  [string]$FromLine = ""
)

$here    = Split-Path -Parent $MyInvocation.MyCommand.Path
$chrome  = "C:\Program Files\Google\Chrome\Application\chrome.exe"
if (-not (Test-Path $chrome)) { $chrome = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" }
$outDir  = Join-Path $here "gift-cards"
New-Item -ItemType Directory -Force $outDir | Out-Null

Add-Type -AssemblyName System.Web
function Enc([string]$s) { [System.Uri]::EscapeDataString($s) }
$qs = "gift=$(Enc $Gift)&to=$(Enc $To)&from=$(Enc $From)&msg=$(Enc $Message)&fromline=$(Enc $FromLine)"
$url = "file:///" + ((Join-Path $here "holiday-gift-card.html") -replace '\\', '/') + "?" + $qs

$safe = ($To -replace '[^A-Za-z0-9]+', '-').Trim('-')
$base = Join-Path $outDir "$safe-$Gift"
$profile = Join-Path $env:TEMP "sfh-print-render-profile"
$common = @("--headless=new", "--disable-gpu", "--hide-scrollbars", "--user-data-dir=$profile",
            "--allow-file-access-from-files", "--virtual-time-budget=15000", "--run-all-compositor-stages-before-draw")

& $chrome @common "--no-pdf-header-footer" "--print-to-pdf=$base.pdf" $url | Out-Null
& $chrome @common "--window-size=816,1056" "--force-device-scale-factor=2" "--screenshot=$base.png" $url | Out-Null

Get-ChildItem "$base.*" | Select-Object FullName, Length
