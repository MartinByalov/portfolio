$ErrorActionPreference = 'SilentlyContinue'
$outDir = "\\VBoxSvr\Studio"
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public class Win32Window {
    [DllImport("user32.dll")]
    public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
    [DllImport("user32.dll")]
    public static extern bool MoveWindow(IntPtr hWnd, int X, int Y, int nWidth, int nHeight, bool bRepaint);
    [DllImport("user32.dll")]
    public static extern bool SetForegroundWindow(IntPtr hWnd);
    [DllImport("user32.dll")]
    public static extern bool SetCursorPos(int X, int Y);
    [DllImport("user32.dll")]
    public static extern bool SetProcessDPIAware();
}
"@
[Win32Window]::SetProcessDPIAware() | Out-Null

function Capture-Screen([string]$outPath) {
    $bounds = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
    $bmp = New-Object System.Drawing.Bitmap($bounds.Width, $bounds.Height)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.CopyFromScreen($bounds.Location, [System.Drawing.Point]::Empty, $bounds.Size)
    $g.Dispose()
    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
}

Remove-Item "$outDir\settings-done.txt" -Force -ErrorAction SilentlyContinue
Stop-Process -Name "WindowsTerminal","OpenConsole" -Force -ErrorAction SilentlyContinue
[Win32Window]::SetCursorPos(1915, 540) | Out-Null

Start-Process "explorer.exe" -ArgumentList "ms-settings:windowsupdate"
Start-Sleep -Milliseconds 1500
Get-Process -Name "ApplicationFrameHost","SystemSettings" -ErrorAction SilentlyContinue | ForEach-Object {
    if ($_.MainWindowHandle -ne [IntPtr]::Zero) {
        [Win32Window]::ShowWindow($_.MainWindowHandle, 9) | Out-Null
        [Win32Window]::MoveWindow($_.MainWindowHandle, 220, 80, 1480, 860, $true) | Out-Null
        [Win32Window]::SetForegroundWindow($_.MainWindowHandle) | Out-Null
    }
}
Start-Sleep -Milliseconds 1800
Capture-Screen "$outDir\vm-scene1-settings.png"
Set-Content -Path "$outDir\settings-done.txt" -Value "OK"
