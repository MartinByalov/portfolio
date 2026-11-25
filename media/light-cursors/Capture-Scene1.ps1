$ErrorActionPreference = 'SilentlyContinue'
$outDir = "\\VBoxSvr\Studio"

Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public class Win32Scene1 {
    [DllImport("user32.dll")]
    public static extern bool SetCursorPos(int X, int Y);
    [DllImport("user32.dll")]
    public static extern void mouse_event(uint dwFlags, int dx, int dy, uint dwData, UIntPtr dwExtraInfo);
    [DllImport("user32.dll")]
    public static extern void keybd_event(byte bVk, byte bScan, uint dwFlags, UIntPtr dwExtraInfo);
    [DllImport("user32.dll")]
    public static extern bool SetProcessDPIAware();
    [DllImport("user32.dll")]
    public static extern bool SystemParametersInfo(uint uiAction, uint uiParam, IntPtr pvParam, uint fWinIni);
}
"@
[Win32Scene1]::SetProcessDPIAware() | Out-Null
[Win32Scene1]::SystemParametersInfo(0x0057, 0, [IntPtr]::Zero, 0x03) | Out-Null

function Capture-Screen([string]$outPath) {
    $bounds = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
    $bmp = New-Object System.Drawing.Bitmap($bounds.Width, $bounds.Height)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.CopyFromScreen($bounds.Location, [System.Drawing.Point]::Empty, $bounds.Size)
    $g.Dispose()
    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
}

# Remove self from Startup so it only runs once
$startupBat = "$env:APPDATA\Microsoft\Windows\Start Menu\Programs\Startup\Auto-Capture.bat"
Remove-Item $startupBat -Force -ErrorAction SilentlyContinue

Start-Sleep -Milliseconds 3500
(New-Object -ComObject Shell.Application).MinimizeAll()
[Win32Scene1]::SetCursorPos(1915, 540) | Out-Null
Start-Sleep -Milliseconds 1200

# 1. Clean Desktop
Capture-Screen "$outDir\vm-scene1-desktop.png"
Set-Content -Path "$outDir\stage-desktop.txt" -Value "OK"
Start-Sleep -Milliseconds 800

# 2. Open Start Menu (shows Admin)
[Win32Scene1]::keybd_event(0x5B, 0, 0, [UIntPtr]::Zero)
Start-Sleep -Milliseconds 80
[Win32Scene1]::keybd_event(0x5B, 0, 2, [UIntPtr]::Zero)
Start-Sleep -Milliseconds 1800
Capture-Screen "$outDir\vm-scene1-start.png"
Set-Content -Path "$outDir\stage-start.txt" -Value "OK"
Start-Sleep -Milliseconds 800

# 3. Open Settings -> Windows Update
Start-Process "explorer.exe" -ArgumentList "ms-settings:windowsupdate"
Start-Sleep -Milliseconds 3500
Capture-Screen "$outDir\vm-scene1-settings.png"
Set-Content -Path "$outDir\capture-done.txt" -Value "OK"
