@echo off
chcp 65001 >nul
title Apply Host Light Cursors Theme

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$src = '%~dp0'.TrimEnd('\'); " ^
  "$dst = Join-Path $env:LOCALAPPDATA 'Cursors\Windows_11_light'; " ^
  "if (([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) { $dst = 'C:\Windows\Cursors\Windows_11_light' }; " ^
  "New-Item -ItemType Directory -Path $dst -Force | Out-Null; " ^
  "Copy-Item (Join-Path $src '*.cur') $dst -Force; Copy-Item (Join-Path $src '*.ani') $dst -Force; " ^
  "$m = @{ 'AppStarting'='working.ani'; 'Arrow'='pointer.cur'; 'Crosshair'='precision.cur'; 'Hand'='link.cur'; 'Help'='help.cur'; 'IBeam'='beam.cur'; 'No'='unavailable.cur'; 'NWPen'='handwriting.cur'; 'Person'='person.cur'; 'Pin'='pin.cur'; 'SizeAll'='move.cur'; 'SizeNESW'='dgn2.cur'; 'SizeNS'='vert.cur'; 'SizeNWSE'='dgn1.cur'; 'SizeWE'='horz.cur'; 'UpArrow'='alternate.cur'; 'Wait'='busy.ani' }; " ^
  "reg.exe add 'HKCU\Control Panel\Cursors' /ve /t REG_SZ /d 'Windows 11 Cursors Light by Jepri Creations' /f | Out-Null; " ^
  "foreach ($k in $m.Keys) { reg.exe add 'HKCU\Control Panel\Cursors' /v $k /t REG_EXPAND_SZ /d (Join-Path $dst $m[$k]) /f | Out-Null }; " ^
  "reg.exe add 'HKCU\Control Panel\Cursors' /v 'CursorBaseSize' /t REG_DWORD /d 32 /f | Out-Null; " ^
  "reg.exe add 'HKCU\Control Panel\Cursors' /v 'Scheme Source' /t REG_DWORD /d 2 /f | Out-Null; " ^
  "Add-Type -TypeDefinition 'using System; using System.Runtime.InteropServices; public class CRef { [DllImport(\"user32.dll\")] public static extern bool SystemParametersInfo(uint a, uint p, IntPtr v, uint f); }'; " ^
  "[CRef]::SystemParametersInfo(0x0057, 0, [IntPtr]::Zero, 0x03) | Out-Null; " ^
  "Write-Host 'Cursors applied live!' -ForegroundColor Green"
