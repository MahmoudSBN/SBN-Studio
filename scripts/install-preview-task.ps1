$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$launcher = Join-Path $projectRoot 'scripts\start-preview.ps1'
$runtime = Join-Path $projectRoot '.data\preview-runtime\node.exe'
$next = Join-Path $projectRoot 'node_modules\next\dist\bin\next'
$taskName = 'SBN Design Local Preview'
$identity = [Security.Principal.WindowsIdentity]::GetCurrent().Name

foreach ($path in @($launcher, $runtime, $next)) {
    if (-not (Test-Path -LiteralPath $path)) { throw "Missing preview file: $path" }
}

$existing = Get-ScheduledTask -TaskName $taskName -ErrorAction SilentlyContinue
if ($existing -and $existing.Description -ne 'Runs the local SBN Design preview.') {
    throw "A different task already uses the name $taskName."
}

$escapedLauncher = $launcher.Replace("'", "''")
$escapedRuntime = $runtime.Replace("'", "''")
$escapedNext = $next.Replace("'", "''")
$bootstrap = "for (`$i = 0; `$i -lt 120; `$i++) { if ((Test-Path -LiteralPath '$escapedLauncher') -and (Test-Path -LiteralPath '$escapedRuntime') -and (Test-Path -LiteralPath '$escapedNext')) { & '$escapedLauncher' -Watch; exit }; Start-Sleep -Seconds 5 }; exit 1"
$encoded = [Convert]::ToBase64String([Text.Encoding]::Unicode.GetBytes($bootstrap))
$action = New-ScheduledTaskAction -Execute (Join-Path $env:SystemRoot 'System32\WindowsPowerShell\v1.0\powershell.exe') -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -EncodedCommand $encoded" -WorkingDirectory $env:USERPROFILE
$logon = New-ScheduledTaskTrigger -AtLogOn -User $identity
$repeat = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(2) -RepetitionInterval (New-TimeSpan -Minutes 2)
$settings = New-ScheduledTaskSettingsSet -ExecutionTimeLimit ([TimeSpan]::Zero) -MultipleInstances IgnoreNew -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -RestartCount 999 -RestartInterval (New-TimeSpan -Minutes 1)
$principal = New-ScheduledTaskPrincipal -UserId $identity -LogonType Interactive -RunLevel Limited
Register-ScheduledTask -TaskName $taskName -Action $action -Trigger @($logon, $repeat) -Settings $settings -Principal $principal -Description 'Runs the local SBN Design preview.' -Force | Out-Null
Start-ScheduledTask -TaskName $taskName
Write-Output "Installed and started $taskName."
