$ErrorActionPreference = 'Stop'
Copy-Item "\\VBoxSvr\Studio\Capture-Scene1.ps1" "C:\Users\Tutorial\Capture-Scene1.ps1" -Force
$startupDir = "C:\Users\Tutorial\AppData\Roaming\Microsoft\Windows\Start Menu\Programs\Startup"
Set-Content -Path (Join-Path $startupDir "Auto-Capture.bat") -Value "@echo off`r`npowershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File C:\Users\Tutorial\Capture-Scene1.ps1" -Encoding ASCII
Write-Output "STARTUP_INSTALLED=OK"
shutdown.exe /r /t 0
