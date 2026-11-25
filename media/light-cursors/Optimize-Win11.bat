@echo off
chcp 65001 >nul
title Win11-Studio Debloat & Performance Optimizer

:: Elevate to Administrator automatically
net session >nul 2>&1
if %errorLevel% neq 0 (
    powershell -NoProfile -ExecutionPolicy Bypass -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
    exit /b
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0Debloat-Win11.ps1"
echo.
pause
