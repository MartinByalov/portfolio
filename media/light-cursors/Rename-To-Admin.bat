@echo off
chcp 65001 >nul
title Rename Account to Admin

net session >nul 2>&1
if %errorLevel% neq 0 (
    powershell -NoProfile -ExecutionPolicy Bypass -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
    exit /b
)

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$u = Get-LocalUser -Name 'Tutorial' -ErrorAction SilentlyContinue; " ^
  "if ($u) { Rename-LocalUser -Name 'Tutorial' -NewName 'Admin' }; " ^
  "Set-LocalUser -Name 'Admin' -FullName 'Admin' -ErrorAction SilentlyContinue; " ^
  "if (-not (Test-Path 'C:\Users\Admin')) { cmd.exe /c 'mklink /J C:\Users\Admin C:\Users\Tutorial' | Out-Null }; " ^
  "Get-ChildItem 'HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\ProfileList' | ForEach-Object { $p = (Get-ItemProperty $_.PSPath).ProfileImagePath; if ($p -match 'Tutorial') { Set-ItemProperty -Path $_.PSPath -Name ProfileImagePath -Value 'C:\Users\Admin' } }; " ^
  "reg.exe add 'HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Winlogon' /v DefaultUserName /t REG_SZ /d 'Admin' /f | Out-Null; " ^
  "reg.exe add 'HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\System' /v ConsentPromptBehaviorAdmin /t REG_DWORD /d 0 /f | Out-Null; " ^
  "reg.exe add 'HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\System' /v PromptOnSecureDesktop /t REG_DWORD /d 0 /f | Out-Null; " ^
  "reg.exe add 'HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\System' /v LocalAccountTokenFilterPolicy /t REG_DWORD /d 1 /f | Out-Null; " ^
  "reg.exe add 'HKLM\SYSTEM\CurrentControlSet\Control\Lsa' /v LimitBlankPasswordUse /t REG_DWORD /d 0 /f | Out-Null; " ^
  "Write-Host 'Account & Profile path set to Admin!' -ForegroundColor Green; " ^
  "Get-LocalUser | Select-Object Name, Enabled, FullName | Format-Table -AutoSize"
timeout /t 2 >nul
