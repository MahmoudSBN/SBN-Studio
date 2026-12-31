param([switch]$Watch)

$projectRoot = Split-Path -Parent $PSScriptRoot
$logDirectory = Join-Path $projectRoot '.data'
$nodePath = Join-Path $logDirectory 'preview-runtime\node.exe'
$nextPath = Join-Path $projectRoot 'node_modules\next\dist\bin\next'

function Test-PreviewPort {
    $client = [System.Net.Sockets.TcpClient]::new()
    try {
        $connection = $client.ConnectAsync('127.0.0.1', 3000)
        return $connection.Wait(1000) -and $client.Connected
    } catch {
        return $false
    } finally {
        $client.Dispose()
    }
}

if ($Watch) {
    Set-Location -LiteralPath $projectRoot
    if (-not (Test-Path -LiteralPath $nodePath) -or -not (Test-Path -LiteralPath $nextPath)) {
        throw 'The local preview runtime or Next.js installation is missing.'
    }
    $watchLog = Join-Path $logDirectory 'preview-watcher.log'
    while ($true) {
        if (-not (Test-PreviewPort)) {
            Add-Content -LiteralPath $watchLog -Value "Starting preview at $(Get-Date -Format o)"
            & $nodePath $nextPath dev --hostname 127.0.0.1 --port 3000 *>> $watchLog
            Add-Content -LiteralPath $watchLog -Value "Preview exited with code $LASTEXITCODE at $(Get-Date -Format o)"
        }
        Start-Sleep -Seconds 3
    }
}

$existingWatcher = Get-CimInstance Win32_Process -Filter "Name = 'powershell.exe'" | Where-Object {
    $_.CommandLine -and $_.CommandLine.Contains($PSCommandPath) -and $_.CommandLine -match '\s-Watch(?:\s|$)'
}
if ($existingWatcher) {
    Write-Output 'The preview watcher is already running at http://127.0.0.1:3000/'
    exit 0
}

New-Item -ItemType Directory -Path $logDirectory -Force | Out-Null
$scriptPath = $PSCommandPath
$arguments = "-NoProfile -ExecutionPolicy Bypass -File `"$scriptPath`" -Watch"
Start-Process -FilePath 'powershell.exe' -ArgumentList $arguments -WorkingDirectory $projectRoot -WindowStyle Hidden -RedirectStandardOutput (Join-Path $logDirectory 'preview.log') -RedirectStandardError (Join-Path $logDirectory 'preview-error.log')
Write-Output 'Preview watcher started for http://127.0.0.1:3000/'
