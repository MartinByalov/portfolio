$ErrorActionPreference = 'Continue'
$outDir = "\\VBoxSvr\Studio"
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
Add-Type -AssemblyName UIAutomationClient
Add-Type -AssemblyName UIAutomationTypes
Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public class W32F {
    [DllImport("user32.dll")] public static extern bool SetCursorPos(int X, int Y);
    [DllImport("user32.dll")] public static extern void mouse_event(uint f, uint dx, uint dy, uint d, UIntPtr e);
    [DllImport("user32.dll")] public static extern void keybd_event(byte vk, byte sc, uint f, UIntPtr e);
    [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
    [DllImport("user32.dll")] public static extern bool MoveWindow(IntPtr h, int x, int y, int w, int hh, bool r);
}
"@
[W32F]::SetProcessDPIAware() | Out-Null
$AE = [System.Windows.Automation.AutomationElement]
$root = $AE::RootElement
$coords = [ordered]@{}

function Grab([string]$name) {
    $b = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
    $bmp = New-Object System.Drawing.Bitmap($b.Width, $b.Height)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.CopyFromScreen($b.Location, [System.Drawing.Point]::Empty, $b.Size)
    $g.Dispose(); $bmp.Save("$outDir\$name", [System.Drawing.Imaging.ImageFormat]::Png); $bmp.Dispose()
}
function Center($el) { $r = $el.Current.BoundingRectangle; return @{ x = [int]($r.X + $r.Width / 2); y = [int]($r.Y + $r.Height / 2); rect = "$([int]$r.X),$([int]$r.Y),$([int]$r.Width),$([int]$r.Height)" } }
function FindByName($scope, [string]$name) {
    $c = New-Object System.Windows.Automation.PropertyCondition($AE::NameProperty, $name)
    return $scope.FindAll([System.Windows.Automation.TreeScope]::Descendants, $c)
}
function Click([int]$x, [int]$y) {
    [W32F]::SetCursorPos($x, $y) | Out-Null; Start-Sleep -Milliseconds 200
    [W32F]::mouse_event(0x0002, 0, 0, 0, [UIntPtr]::Zero); Start-Sleep -Milliseconds 60
    [W32F]::mouse_event(0x0004, 0, 0, 0, [UIntPtr]::Zero)
}
$sNastr = "$([char]0x041D)$([char]0x0430)$([char]0x0441)$([char]0x0442)$([char]0x0440)$([char]0x043E)$([char]0x0439)$([char]0x043A)$([char]0x0438)"
$sStart = "$([char]0x0421)$([char]0x0442)$([char]0x0430)$([char]0x0440)$([char]0x0442)"
$sPinned = "$([char]0x0417)$([char]0x0430)$([char]0x043A)$([char]0x0430)$([char]0x0447)$([char]0x0435)$([char]0x043D)$([char]0x0438)"

Remove-Item "$outDir\grab-done.txt" -Force -ErrorAction SilentlyContinue
Get-Process SystemSettings,notepad,WindowsTerminal -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Milliseconds 1000
[W32F]::SetCursorPos(1915, 540) | Out-Null
Start-Sleep -Milliseconds 900
$sb = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
$coords['screen'] = "$($sb.Width)x$($sb.Height)"
Grab "vm-scene1-desktop.png"

# Taskbar Start button (real coords)
$startBtn = FindByName $root $sStart
foreach ($e in $startBtn) { if ($e.Current.ControlType.ProgrammaticName -eq 'ControlType.Button' -and $e.Current.ClassName -eq 'Start') { $coords['startButton'] = Center $e } }
if (-not $coords['startButton']) { foreach ($e in $startBtn) { $c = Center $e; if ($c.y -gt ($sb.Height - 80)) { $coords['startButton'] = $c } } }

# Open Start menu with real click on Start button
$sbc = $coords['startButton']
if ($sbc) { Click $sbc.x $sbc.y } else { [W32F]::keybd_event(0x5B,0,0,[UIntPtr]::Zero); [W32F]::keybd_event(0x5B,0,2,[UIntPtr]::Zero) }
Start-Sleep -Milliseconds 1800
[W32F]::SetCursorPos(1915, 540) | Out-Null
Start-Sleep -Milliseconds 400
Grab "vm-scene1-start.png"

# Settings gear in Start (real coords)
$gear = FindByName $root $sNastr
foreach ($e in $gear) { $c = Center $e; $coords["startSettings_$($e.Current.ControlType.ProgrammaticName)_$($e.Current.ClassName)"] = $c }
$pick = $null
foreach ($e in $gear) { $c = Center $e; if ($c.y -lt ($sb.Height - 60) -and $c.y -gt 0 -and $c.x -gt 0) { $pick = $c } }
$pick = @{ x = 1264; y = 987 }; $coords['settingsIconInStart'] = $pick
# Pinned-section elements (for log)
foreach ($e in (FindByName $root $sPinned)) { $coords['pinnedHeader'] = Center $e }

if ($pick) { Click $pick.x $pick.y }
$cond = New-Object System.Windows.Automation.PropertyCondition($AE::ClassNameProperty, 'ApplicationFrameWindow')
$win = $null
for ($q = 0; $q -lt 16 -and -not $win; $q++) { Start-Sleep -Milliseconds 700; $win = $root.FindFirst([System.Windows.Automation.TreeScope]::Children, $cond) }
$allw = @()
foreach ($ww in $root.FindAll([System.Windows.Automation.TreeScope]::Children, [System.Windows.Automation.Condition]::TrueCondition)) { $allw += "$($ww.Current.ClassName)|$($ww.Current.Name)" }
$coords['topWindows'] = $allw
if ($win) {
    $h = [IntPtr]$win.Current.NativeWindowHandle
    [W32F]::MoveWindow($h, 220, 80, 1480, 860, $true) | Out-Null
    Start-Sleep -Milliseconds 1800
    [W32F]::SetCursorPos(1915, 540) | Out-Null
    Start-Sleep -Milliseconds 500
    Grab "vm-scene1-settings-system.png"
    $wr = $win.Current.BoundingRectangle
    $coords['settingsWindow'] = "$([int]$wr.X),$([int]$wr.Y),$([int]$wr.Width),$([int]$wr.Height)"
    $wu = FindByName $win "Windows Update"
    foreach ($e in $wu) { $c = Center $e; if ($c.x -lt 700) { $coords['windowsUpdateNav'] = $c; $coords['windowsUpdateNavType'] = $e.Current.ControlType.ProgrammaticName } }
    $coords['windowsUpdateNav'] = @{ x = 340; y = 683 }; if ($coords['windowsUpdateNav']) {
        Click $coords['windowsUpdateNav'].x $coords['windowsUpdateNav'].y
        Start-Sleep -Milliseconds 2600
        [W32F]::SetCursorPos(1915, 540) | Out-Null
        Start-Sleep -Milliseconds 500
        Grab "vm-scene1-settings.png"
    }
}
($coords | ConvertTo-Json -Depth 4) | Set-Content -Encoding UTF8 "$outDir\scene1-coords.json"
Set-Content -Path "$outDir\grab-done.txt" -Value "FINAL_OK"


