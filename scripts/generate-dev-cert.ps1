param(
  [string]$ExtraHosts = $env:EXTRA_CERT_HOSTS
)

$projectRoot = Split-Path -Parent $PSScriptRoot
$mkcertPath = Join-Path (Split-Path -Parent $projectRoot) 'mkcert.exe'
$certDir = Join-Path $projectRoot 'certs'

if (-not (Test-Path $mkcertPath)) {
  Write-Error "mkcert.exe not found: $mkcertPath"
  exit 1
}

if (-not (Test-Path $certDir)) {
  New-Item -ItemType Directory -Path $certDir | Out-Null
}

$hosts = @('localhost', '127.0.0.1', '::1')
if ($ExtraHosts) {
  $hosts += ($ExtraHosts -split ',' | ForEach-Object { $_.Trim() } | Where-Object { $_ })
}

Set-Location $certDir
& $mkcertPath -install
& $mkcertPath -key-file localhost-key.pem -cert-file localhost.pem $hosts

Write-Host "Certificates created in $certDir for hosts: $($hosts -join ', ')"
