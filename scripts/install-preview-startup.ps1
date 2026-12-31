$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$launcher = Join-Path $projectRoot 'scripts\start-preview.ps1'
$runtime = Join-Path $projectRoot '.data\preview-runtime\node.exe'
$next = Join-Path $projectRoot 'node_modules\next\dist\bin\next'

if (-not (Test-Path -LiteralPath $runtime) -or -not (Test-Path -LiteralPath $next)) {
    throw 'The local Node runtime and project dependencies must be present first.'
}

# Wait for the OneDrive project to become available after sign-in.
$escapedLauncher = $launcher.Replace("'", "''")
$escapedRuntime = $runtime.Replace("'", "''")
$escapedNext = $next.Replace("'", "''")
$bootstrap = "for (`$i = 0; `$i -lt 120; `$i++) { if ((Test-Path -LiteralPath '$escapedLauncher') -and (Test-Path -LiteralPath '$escapedRuntime') -and (Test-Path -LiteralPath '$escapedNext')) { & '$escapedLauncher'; exit }; Start-Sleep -Seconds 5 }"
$encoded = [Convert]::ToBase64String([Text.Encoding]::Unicode.GetBytes($bootstrap))
$shortcutPath = Join-Path ([Environment]::GetFolderPath('Startup')) 'SBN Design Preview.lnk'
$shortcut = (New-Object -ComObject WScript.Shell).CreateShortcut($shortcutPath)
$shortcut.TargetPath = Join-Path $env:SystemRoot 'System32\WindowsPowerShell\v1.0\powershell.exe'
$shortcut.Arguments = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -EncodedCommand $encoded"
$shortcut.WorkingDirectory = $env:USERPROFILE
$shortcut.Description = 'Start the local SBN Design preview at sign-in'
$shortcut.Save()
Write-Output "Updated startup shortcut: $shortcutPath"
