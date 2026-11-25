$ErrorActionPreference = 'SilentlyContinue'
$outDir = "\\VBoxSvr\Studio"
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public class Win32CleanGrab {
    [DllImport("user32.dll")]
    public static extern bool SetCursorPos(int X, int Y);
    [DllImport("user32.dll")]
    public static extern void mouse_event(uint dwFlags, uint dx, uint dy, uint dwData, UIntPtr dwExtraInfo);
    [DllImport("user32.dll")]
    public static extern void keybd_event(byte bVk, byte bScan, uint dwFlags, UIntPtr dwExtraInfo);
    [DllImport("user32.dll")]
    public static extern bool SetProcessDPIAware();
    [DllImport("user32.dll")]
    public static extern IntPtr FindWindow(string lpClassName, string lpWindowName);
    [DllImport("user32.dll")]
    public static extern bool MoveWindow(IntPtr hWnd, int X, int Y, int nWidth, int nHeight, bool bRepaint);
    [DllImport("user32.dll")]
    public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
}
"@
[Win32CleanGrab]::SetProcessDPIAware() | Out-Null

function Capture-Screen([string]$outPath) {
    $bounds = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
    $bmp = New-Object System.Drawing.Bitmap($bounds.Width, $bounds.Height)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.CopyFromScreen($bounds.Location, [System.Drawing.Point]::Empty, $bounds.Size)
    $g.Dispose()
    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
}

Remove-Item "$outDir\grab-done.txt" -Force -ErrorAction SilentlyContinue

# 1. Clean desktop state (no windows, no taskbar icons)
Stop-Process -Name "SystemSettings","WindowsTerminal","OpenConsole","SnippingTool" -Force -ErrorAction SilentlyContinue
[Win32CleanGrab]::SetCursorPos(1915, 540) | Out-Null
[Win32CleanGrab]::mouse_event(0x0002, 0, 0, 0, [UIntPtr]::Zero)
[Win32CleanGrab]::mouse_event(0x0004, 0, 0, 0, [UIntPtr]::Zero)
Start-Sleep -Milliseconds 900
Capture-Screen "$outDir\vm-scene1-desktop.png"

# 2. Open Start Menu (shows Admin + Settings gear icon at bottom bar)
[Win32CleanGrab]::keybd_event(0x5B, 0, 0, [UIntPtr]::Zero)
Start-Sleep -Milliseconds 80
[Win32CleanGrab]::keybd_event(0x5B, 0, 2, [UIntPtr]::Zero)
Start-Sleep -Milliseconds 1600
Capture-Screen "$outDir\vm-scene1-start.png"

# Close Start Menu
[Win32CleanGrab]::keybd_event(0x5B, 0, 0, [UIntPtr]::Zero)
Start-Sleep -Milliseconds 80
[Win32CleanGrab]::keybd_event(0x5B, 0, 2, [UIntPtr]::Zero)
Start-Sleep -Milliseconds 600

# 3. Open Settings -> System (Настройки -> Система)
Start-Process "ms-settings:system"
Start-Sleep -Milliseconds 1200
$hwnd = [Win32CleanGrab]::FindWindow("ApplicationFrameWindow", "Настройки")
if ($hwnd -eq [IntPtr]::Zero) {
    $hwnd = [Win32CleanGrab]::FindWindow("ApplicationFrameWindow", "Settings")
}
if ($hwnd -ne [IntPtr]::Zero) {
    [Win32CleanGrab]::ShowWindow($hwnd, 9) | Out-Null
    [Win32CleanGrab]::MoveWindow($hwnd, 220, 80, 1480, 860, $true) | Out-Null
}
Start-Sleep -Milliseconds 2600
Capture-Screen "$outDir\vm-scene1-settings-system.png"

# 4. Navigate to Windows Update inside the same Settings window
Start-Process "ms-settings:windowsupdate"
Start-Sleep -Milliseconds 2200
if ($hwnd -ne [IntPtr]::Zero) {
    [Win32CleanGrab]::MoveWindow($hwnd, 220, 80, 1480, 860, $true) | Out-Null
}
Start-Sleep -Milliseconds 500
Capture-Screen "$outDir\vm-scene1-settings.png"

Set-Content -Path "$outDir\grab-done.txt" -Value "CLEAN_OK"
