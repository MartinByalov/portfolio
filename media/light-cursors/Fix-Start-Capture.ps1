$ErrorActionPreference = 'SilentlyContinue'
$outDir = "\\VBoxSvr\Studio"
Copy-Item "$env:LOCALAPPDATA\Packages\Microsoft.Windows.StartMenuExperienceHost_cw5n1h2txyewy\LocalState\start2.bin" "$outDir\start2.bin" -Force
Copy-Item "$env:LOCALAPPDATA\Packages\Microsoft.Windows.StartMenuExperienceHost_cw5n1h2txyewy\LocalState\88000963" "$outDir\88000963.bin" -Force
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public class Win32PinGrab {
    [DllImport("user32.dll")]
    public static extern bool SetCursorPos(int X, int Y);
    [DllImport("user32.dll")]
    public static extern void mouse_event(uint dwFlags, uint dx, uint dy, uint dwData, UIntPtr dwExtraInfo);
    [DllImport("user32.dll")]
    public static extern void keybd_event(byte bVk, byte bScan, uint dwFlags, UIntPtr dwExtraInfo);
    [DllImport("user32.dll")]
    public static extern bool SetProcessDPIAware();
}
"@
[Win32PinGrab]::SetProcessDPIAware() | Out-Null

Remove-Item "$outDir\start-done.txt" -Force -ErrorAction SilentlyContinue
Stop-Process -Name "SystemSettings" -Force -ErrorAction SilentlyContinue
Start-Sleep -Milliseconds 600

# Click Start button (960, 1056) to ensure Start Menu is open
[Win32PinGrab]::SetCursorPos(960, 1056) | Out-Null
Start-Sleep -Milliseconds 100
[Win32PinGrab]::mouse_event(0x0002, 0, 0, 0, [UIntPtr]::Zero)
[Win32PinGrab]::mouse_event(0x0004, 0, 0, 0, [UIntPtr]::Zero)
Start-Sleep -Milliseconds 1200

# Click "Изглед: Категория" dropdown at (1248, 363)
[Win32PinGrab]::SetCursorPos(1248, 363) | Out-Null
Start-Sleep -Milliseconds 150
[Win32PinGrab]::mouse_event(0x0002, 0, 0, 0, [UIntPtr]::Zero)
[Win32PinGrab]::mouse_event(0x0004, 0, 0, 0, [UIntPtr]::Zero)
Start-Sleep -Milliseconds 800

$bounds = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
$bmp = New-Object System.Drawing.Bitmap($bounds.Width, $bounds.Height)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.CopyFromScreen($bounds.Location, [System.Drawing.Point]::Empty, $bounds.Size)
$g.Dispose()
$bmp.Save("$outDir\vm-start-dropdown.png", [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()

Set-Content -Path "$outDir\start-done.txt" -Value "DROPDOWN_OK"
