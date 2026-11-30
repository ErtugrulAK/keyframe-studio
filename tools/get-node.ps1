# Downloads a portable Node.js into ..\runtime\node (no installer, no admin
# rights, nothing outside this folder) and checks its SHA-256 against the
# checksum list nodejs.org publishes for that release.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$version = 'v22.12.0'
$arch = if ($env:PROCESSOR_ARCHITECTURE -eq 'ARM64') { 'arm64' } else { 'x64' }
$name = "node-$version-win-$arch"
$base = "https://nodejs.org/dist/$version"
$runtime = Join-Path (Split-Path $PSScriptRoot -Parent) 'runtime'
$zip = Join-Path $runtime "$name.zip"

New-Item -ItemType Directory -Force -Path $runtime | Out-Null
Write-Host "Downloading Node.js $version ($arch), about 30 MB..."
Invoke-WebRequest -Uri "$base/$name.zip" -OutFile $zip -UseBasicParsing
$sums = (Invoke-WebRequest -Uri "$base/SHASUMS256.txt" -UseBasicParsing).Content
$line = ($sums -split "`n") | Where-Object { $_ -match "\s$([regex]::Escape("$name.zip"))\s*$" } | Select-Object -First 1
if (-not $line) { throw "No checksum found for $name.zip." }
$expected = ($line -split '\s+')[0].ToLower()
$actual = (Get-FileHash -Algorithm SHA256 -Path $zip).Hash.ToLower()
if ($expected -ne $actual) {
  Remove-Item $zip -Force
  throw "The download is damaged (checksum mismatch). Run start.bat again."
}

Write-Host 'Unpacking...'
$target = Join-Path $runtime 'node'
if (Test-Path $target) { Remove-Item $target -Recurse -Force }
Expand-Archive -Path $zip -DestinationPath $runtime -Force
Rename-Item -Path (Join-Path $runtime $name) -NewName 'node'
Remove-Item $zip -Force
Write-Host 'Node.js is ready.'
