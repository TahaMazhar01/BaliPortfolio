# Start the built preview independently of an interactive terminal.
$repoPath = Split-Path -Parent $PSScriptRoot
$listener = Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue
if ($listener) {
  Write-Output 'Port 3000 is already running; no second server was started.'
  exit 0
}
if (-not (Test-Path (Join-Path $repoPath '.next/BUILD_ID'))) { throw 'Run npm run build before starting the preview.' }
$logPath = Join-Path $env:TEMP 'connectivo-preview'
New-Item -ItemType Directory -Force -Path $logPath | Out-Null
$nodePath = (Get-Command node).Source
$server = Start-Process -FilePath $nodePath -ArgumentList 'node_modules/next/dist/bin/next start --port 3000' -WorkingDirectory $repoPath -WindowStyle Hidden -RedirectStandardOutput (Join-Path $logPath 'stdout.log') -RedirectStandardError (Join-Path $logPath 'stderr.log') -PassThru
Write-Output "Preview started: PID $($server.Id). Logs: $logPath"
