# Genera dist/laraigo-temas-v<version>.zip con solo los archivos que necesita la extensión.
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

$manifest = Get-Content "manifest.json" -Raw | ConvertFrom-Json
$version = $manifest.version

$files = @(
  "manifest.json", "config.js", "sky.js", "candy.js", "scenes.js", "newyear.js", "peru.js", "snow.js",
  "content.js", "theme.css", "newyear.css", "peru.css", "knit.svg",
  "popup.html", "popup.js", "popup.css", "icons"
)
foreach ($f in $files) { if (-not (Test-Path $f)) { throw "Falta el archivo requerido: $f" } }

New-Item -ItemType Directory -Force -Path "dist" | Out-Null
$zip = Join-Path $root "dist/laraigo-temas-v$version.zip"
if (Test-Path $zip) { Remove-Item $zip -Force }
Compress-Archive -Path $files -DestinationPath $zip
Write-Output "Creado: $zip"
