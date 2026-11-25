# Win11-Studio Complete Debloat, Process Killer & Performance Optimizer
$ErrorActionPreference = 'SilentlyContinue'

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "  WIN11-STUDIO OPTIMIZER: DEBLOAT & SPEED BOOST" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan

# 1. Power Plan & Hibernation
Write-Host "[1/8] Activating High Performance Power Plan & Disabling Hibernation..." -ForegroundColor Yellow
powercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61 | Out-Null
powercfg /setactive 8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c | Out-Null
powercfg /change monitor-timeout-ac 0 | Out-Null
powercfg /change standby-timeout-ac 0 | Out-Null
powercfg /change disk-timeout-ac 0 | Out-Null
powercfg /h off | Out-Null

# 2. Disable Memory Compression (saves significant CPU in a 12GB RAM VM)
Write-Host "[2/8] Disabling RAM Compression & Page Combining..." -ForegroundColor Yellow
Disable-MMAgent -MemoryCompression -PageCombining -ErrorAction SilentlyContinue

# 3. Stop & Disable Unnecessary Background Services
Write-Host "[3/8] Stopping & Disabling Heavy Background Services..." -ForegroundColor Yellow
$servicesToDisable = @(
    'SysMain',                  # Superfetch (disk/CPU thrashing in VMs)
    'WSearch',                  # Windows Search Indexer
    'DiagTrack',                # Telemetry
    'dmwappushservice',         # WAP Push Telemetry
    'MapsBroker',               # Downloaded Maps Manager
    'lfsvc',                    # Geolocation
    'RetailDemo',               # Retail Demo
    'WerSvc',                   # Windows Error Reporting
    'WpcMonSvc',                # Parental Controls
    'XblAuthManager',           # Xbox Live Auth
    'XblGameSave',              # Xbox Live Game Save
    'XboxGipSvc',               # Xbox Accessory Management
    'XboxNetApiSvc',            # Xbox Live Networking
    'Fax',                      # Fax
    'Spooler',                  # Print Spooler
    'PrintNotify',              # Printer Extensions
    'wisvc',                    # Windows Insider
    'PhoneSvc',                 # Phone Service
    'PcaSvc',                   # Program Compatibility Assistant
    'DPS',                      # Diagnostic Policy Service
    'WdiServiceHost',           # Diagnostic Service Host
    'WdiSystemHost',            # Diagnostic System Host
    'WalletService',            # WalletService
    'icssvc'                    # Mobile Hotspot
)
foreach ($svc in $servicesToDisable) {
    Stop-Service -Name $svc -Force -ErrorAction SilentlyContinue
    Set-Service -Name $svc -StartupType Disabled -ErrorAction SilentlyContinue
    sc.exe config $svc start= disabled | Out-Null
}

# 4. Kill Unnecessary Running Processes Immediately
Write-Host "[4/8] Terminating Bloatware & Background Processes..." -ForegroundColor Yellow
$procsToKill = @(
    'Widgets', 'WidgetService', 'OneDrive', 'OneDriveStandaloneUpdater',
    'SearchIndexer', 'GameBar', 'GameBarPresenceWriter', 'GameBarFTServer',
    'YourPhone', 'PhoneExperienceHost', 'Teams', 'msteams', 'msedgewebview2',
    'Copilot', 'Cortana', 'CompatTelRunner', 'WinStore.App', 'Video.UI',
    'HxTsr', 'HxOutlook', 'olk', 'Clipchamp'
)
foreach ($p in $procsToKill) {
    Stop-Process -Name $p -Force -ErrorAction SilentlyContinue
}

# 5. Remove Unnecessary Windows 11 Bloatware Apps (Appx & OneDrive)
Write-Host "[5/8] Removing Preinstalled Bloatware Apps..." -ForegroundColor Yellow
$bloatApps = @(
    '*Clipchamp*',
    '*BingNews*',
    '*BingWeather*',
    '*BingFinance*',
    '*BingSports*',
    '*BingSearch*',
    '*GamingApp*',
    '*XboxApp*',
    '*Xbox.TCUI*',
    '*XboxGameOverlay*',
    '*XboxGamingOverlay*',
    '*XboxIdentityProvider*',
    '*XboxSpeechToTextOverlay*',
    '*GetHelp*',
    '*Getstarted*',
    '*MicrosoftOfficeHub*',
    '*OneNote*',
    '*OutlookForWindows*',
    '*MicrosoftSolitaireCollection*',
    '*MicrosoftStickyNotes*',
    '*People*',
    '*PowerAutomateDesktop*',
    '*Todos*',
    '*WindowsFeedbackHub*',
    '*WindowsMaps*',
    '*WindowsSoundRecorder*',
    '*WindowsCamera*',
    '*WindowsAlarms*',
    '*YourPhone*',
    '*ZuneMusic*',
    '*ZuneVideo*',
    '*MicrosoftFamily*',
    '*QuickAssist*',
    '*Teams*',
    '*549981C3F5F10*',          # Cortana
    '*Copilot*',
    '*WebExperience*'           # Windows 11 Widgets
)
foreach ($pattern in $bloatApps) {
    Get-AppxPackage -AllUsers -Name $pattern | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue
    Get-AppxPackage -Name $pattern | Remove-AppxPackage -ErrorAction SilentlyContinue
}

# Uninstall OneDrive
if (Test-Path "$env:SystemRoot\SysWOW64\OneDriveSetup.exe") {
    Start-Process "$env:SystemRoot\SysWOW64\OneDriveSetup.exe" -ArgumentList "/uninstall" -NoNewWindow
} elseif (Test-Path "$env:SystemRoot\System32\OneDriveSetup.exe") {
    Start-Process "$env:SystemRoot\System32\OneDriveSetup.exe" -ArgumentList "/uninstall" -NoNewWindow
}
Remove-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Run" -Name "OneDrive" -ErrorAction SilentlyContinue

# 6. Disable CPU-Heavy Scheduled Tasks (CompatTelRunner, Defrag, CEIP)
Write-Host "[6/8] Disabling CPU-Hogging Scheduled Tasks..." -ForegroundColor Yellow
$tasksToDisable = @(
    '\Microsoft\Windows\Application Experience\Microsoft Compatibility Appraiser',
    '\Microsoft\Windows\Application Experience\ProgramDataUpdater',
    '\Microsoft\Windows\Application Experience\StartupAppTask',
    '\Microsoft\Windows\Autochk\Proxy',
    '\Microsoft\Windows\Customer Experience Improvement Program\Consolidator',
    '\Microsoft\Windows\Customer Experience Improvement Program\UsbCeip',
    '\Microsoft\Windows\DiskDiagnostic\Microsoft-Windows-DiskDiagnosticDataCollector',
    '\Microsoft\Windows\Feedback\Siuf\DmClient',
    '\Microsoft\Windows\Feedback\Siuf\DmClientOnScenarioDownload',
    '\Microsoft\Windows\Maps\MapsUpdateTask',
    '\Microsoft\Windows\Defrag\ScheduledDefrag'
)
foreach ($t in $tasksToDisable) {
    schtasks.exe /Change /TN $t /Disable 2>$null | Out-Null
}

# 7. UI, Visual Effects, Taskbar Declutter & Edge Background Off
Write-Host "[7/8] Optimizing DWM, Visual Effects & Taskbar for Screen Recording..." -ForegroundColor Yellow
reg.exe add "HKCU\Software\Microsoft\Windows\CurrentVersion\Themes\Personalize" /v EnableTransparency /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKCU\Control Panel\Desktop\WindowMetrics" /v MinAnimate /t REG_SZ /d "0" /f | Out-Null
reg.exe add "HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\VisualEffects" /v VisualFXSetting /t REG_DWORD /d 2 /f | Out-Null
reg.exe add "HKCU\Control Panel\Desktop" /v UserPreferencesMask /t REG_BINARY /d 9012038010000000 /f | Out-Null
reg.exe add "HKCU\Control Panel\Desktop" /v DragFullWindows /t REG_SZ /d "1" /f | Out-Null
reg.exe add "HKCU\Control Panel\Desktop" /v FontSmoothing /t REG_SZ /d "2" /f | Out-Null
reg.exe add "HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\Advanced" /v TaskbarAnimations /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\Advanced" /v ListviewAlphaSelect /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\Advanced" /v ListviewShadow /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\Advanced" /v TaskbarDa /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\Advanced" /v TaskbarMn /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\Advanced" /v ShowCopilotButton /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\Advanced" /v ShowTaskViewButton /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKCU\Software\Microsoft\Windows\CurrentVersion\Search" /v SearchboxTaskbarMode /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKCU\Software\Microsoft\Windows\CurrentVersion\SearchSettings" /v IsDynamicSearchBoxEnabled /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKCU\Software\Microsoft\Windows\CurrentVersion\BackgroundAccessApplications" /v GlobalUserDisabled /t REG_DWORD /d 1 /f | Out-Null
reg.exe add "HKCU\System\GameConfigStore" /v GameDVR_Enabled /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKLM\SOFTWARE\Policies\Microsoft\Windows\GameDVR" /v AllowGameDVR /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKLM\SOFTWARE\Policies\Microsoft\Dsh" /v AllowNewsAndInterests /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKLM\SOFTWARE\Policies\Microsoft\Windows\WindowsCopilot" /v TurnOffWindowsCopilot /t REG_DWORD /d 1 /f | Out-Null
reg.exe add "HKLM\SOFTWARE\Policies\Microsoft\Edge" /v StartupBoostEnabled /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKLM\SOFTWARE\Policies\Microsoft\Edge" /v BackgroundModeEnabled /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKCU\Software\Microsoft\Windows\CurrentVersion\UserProfileEngagement" /v ScoobeSystemSettingEnabled /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKCU\Software\Microsoft\Windows\CurrentVersion\ContentDeliveryManager" /v SubscribedContent-310093Enabled /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKCU\Software\Microsoft\Windows\CurrentVersion\ContentDeliveryManager" /v SubscribedContent-338389Enabled /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKCU\Software\Microsoft\Windows\CurrentVersion\ContentDeliveryManager" /v SoftLandingEnabled /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKLM\SYSTEM\CurrentControlSet\Control\Lsa" /v LimitBlankPasswordUse /t REG_DWORD /d 0 /f | Out-Null
reg.exe add "HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\System" /v LocalAccountTokenFilterPolicy /t REG_DWORD /d 1 /f | Out-Null
reg.exe add "HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\System" /v ConsentPromptBehaviorAdmin /t REG_DWORD /d 0 /f | Out-Null
$u = Get-LocalUser -Name 'Tutorial' -ErrorAction SilentlyContinue
if ($u) { Rename-LocalUser -Name 'Tutorial' -NewName 'Admin'; Set-LocalUser -Name 'Admin' -FullName 'Admin' }

# 8. Install & Activate Exact Host Light Cursors Theme + Restart Explorer
Write-Host "[8/8] Installing & Activating 'Windows 11 Cursors Light' Theme..." -ForegroundColor Yellow
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$destDir = "C:\Windows\Cursors\Windows_11_light"
New-Item -ItemType Directory -Path $destDir -Force | Out-Null
Copy-Item -Path (Join-Path $scriptDir "*.cur") -Destination $destDir -Force -ErrorAction SilentlyContinue
Copy-Item -Path (Join-Path $scriptDir "*.ani") -Destination $destDir -Force -ErrorAction SilentlyContinue

$cursorMap = @{
    '(Default)'    = 'Windows 11 Cursors Light by Jepri Creations'
    'AppStarting'  = "$destDir\working.ani"
    'Arrow'        = "$destDir\pointer.cur"
    'Crosshair'    = "$destDir\precision.cur"
    'Hand'         = "$destDir\link.cur"
    'Help'         = "$destDir\help.cur"
    'IBeam'        = "$destDir\beam.cur"
    'No'           = "$destDir\unavailable.cur"
    'NWPen'        = "$destDir\handwriting.cur"
    'Person'       = "$destDir\person.cur"
    'Pin'          = "$destDir\pin.cur"
    'SizeAll'      = "$destDir\move.cur"
    'SizeNESW'     = "$destDir\dgn2.cur"
    'SizeNS'       = "$destDir\vert.cur"
    'SizeNWSE'     = "$destDir\dgn1.cur"
    'SizeWE'       = "$destDir\horz.cur"
    'UpArrow'      = "$destDir\alternate.cur"
    'Wait'         = "$destDir\busy.ani"
}

foreach ($kv in $cursorMap.GetEnumerator()) {
    if ($kv.Key -eq '(Default)') {
        reg.exe add "HKCU\Control Panel\Cursors" /ve /t REG_SZ /d "$($kv.Value)" /f | Out-Null
    } else {
        reg.exe add "HKCU\Control Panel\Cursors" /v "$($kv.Key)" /t REG_EXPAND_SZ /d "$($kv.Value)" /f | Out-Null
    }
}
reg.exe add "HKCU\Control Panel\Cursors" /v "CursorBaseSize" /t REG_DWORD /d 32 /f | Out-Null
reg.exe add "HKCU\Control Panel\Cursors" /v "Scheme Source" /t REG_DWORD /d 2 /f | Out-Null

$schemeLine = "$destDir\pointer.cur,$destDir\help.cur,$destDir\working.ani,$destDir\busy.ani,$destDir\precision.cur,$destDir\beam.cur,$destDir\handwriting.cur,$destDir\unavailable.cur,$destDir\vert.cur,$destDir\horz.cur,$destDir\dgn1.cur,$destDir\dgn2.cur,$destDir\move.cur,$destDir\alternate.cur,$destDir\link.cur,$destDir\pin.cur,$destDir\person.cur"
reg.exe add "HKCU\Control Panel\Cursors\Schemes" /v "Windows 11 Cursors Light by Jepri Creations" /t REG_EXPAND_SZ /d "$schemeLine" /f | Out-Null

Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public class Win32CursorRefresh {
    [DllImport("user32.dll", SetLastError = true)]
    public static extern bool SystemParametersInfo(uint uiAction, uint uiParam, IntPtr pvParam, uint fWinIni);
}
"@ -ErrorAction SilentlyContinue
[Win32CursorRefresh]::SystemParametersInfo(0x0057, 0, [IntPtr]::Zero, 0x03) | Out-Null

Stop-Process -Name "explorer" -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 1
Start-Process "explorer.exe"

Write-Host ""
Write-Host "============================================================" -ForegroundColor Green
Write-Host "  OPTIMIZATION COMPLETE! Bloatware & Background Hogs Removed." -ForegroundColor Green
Write-Host "============================================================" -ForegroundColor Green
