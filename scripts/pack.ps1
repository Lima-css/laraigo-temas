# Genera dist/laraigo-temas-v<version>.zip con solo los archivos que necesita la extensión.
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

$manifest = Get-Content "manifest.json" -Raw | ConvertFrom-Json
$version = $manifest.version

$items = @("manifest.json", "src", "assets")
foreach ($f in $items) { if (-not (Test-Path $f)) { throw "Falta el archivo requerido: $f" } }

New-Item -ItemType Directory -Force -Path "dist" | Out-Null
$zip = Join-Path $root "dist/laraigo-temas-v$version.zip"
if (Test-Path $zip) { Remove-Item $zip -Force }
Compress-Archive -Path $items -DestinationPath $zip
Write-Output "Creado: $zip"
