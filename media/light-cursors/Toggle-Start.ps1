$outFile = "\\VBoxSvr\Studio\toggle-out.txt"
Add-Type -AssemblyName UIAutomationClient
Add-Type -AssemblyName UIAutomationTypes
$log = @()
Get-Process SystemSettings,notepad -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Milliseconds 800
Start-Process "ms-settings:personalization-start-places"
Start-Sleep -Seconds 4
$root = [System.Windows.Automation.AutomationElement]::RootElement
$cond = New-Object System.Windows.Automation.PropertyCondition([System.Windows.Automation.AutomationElement]::ClassNameProperty, 'ApplicationFrameWindow')
$w = $root.FindFirst([System.Windows.Automation.TreeScope]::Children, $cond)
$tc = New-Object System.Windows.Automation.PropertyCondition([System.Windows.Automation.AutomationElement]::IsTogglePatternAvailableProperty, $true)
$els = $w.FindAll([System.Windows.Automation.TreeScope]::Descendants, $tc)
foreach ($e in $els) {
    $pat = $e.GetCurrentPattern([System.Windows.Automation.TogglePattern]::Pattern)
    $state = $pat.Current.ToggleState
    $id = $e.Current.AutomationId
    $want = if ($id -eq 'SystemSettings_Start_PlacesSettings_ToggleSwitch') { 'On' } else { 'Off' }
    if ($id -like 'SystemSettings_Start_Places*' -and "$state" -ne $want) { $pat.Toggle(); Start-Sleep -Milliseconds 500; $log += "FIXED $id -> $($pat.Current.ToggleState)" }
    elseif ($id -like 'SystemSettings_Start_Places*') { $log += "OK $id = $state" }
}
Get-Process SystemSettings -ErrorAction SilentlyContinue | Stop-Process -Force
$log | Set-Content -Encoding UTF8 $outFile
