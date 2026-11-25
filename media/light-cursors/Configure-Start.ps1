$ErrorActionPreference = 'SilentlyContinue'

# 1. PolicyManager current\device\Start
$pmStart = "HKLM:\SOFTWARE\Microsoft\PolicyManager\current\device\Start"
New-Item -Path $pmStart -Force | Out-Null

$pinsJson = '{"pinnedList":[{"desktopAppId":"MSEdge"},{"desktopAppLink":"%APPDATA%\\Microsoft\\Windows\\Start Menu\\Programs\\File Explorer.lnk"},{"packagedAppId":"windows.immersivecontrolpanel_cw5n1h2txyewy!microsoft.windows.immersivecontrolpanel"}]}'

Set-ItemProperty -Path $pmStart -Name "HideRecommendedSection" -Type DWord -Value 1
Set-ItemProperty -Path $pmStart -Name "HideRecommendedSection_ProviderSet" -Type DWord -Value 1
Set-ItemProperty -Path $pmStart -Name "HideAppList" -Type DWord -Value 2
Set-ItemProperty -Path $pmStart -Name "HideAppList_ProviderSet" -Type DWord -Value 1
Set-ItemProperty -Path $pmStart -Name "HideCategoryView" -Type DWord -Value 1
Set-ItemProperty -Path $pmStart -Name "HideCategoryView_ProviderSet" -Type DWord -Value 1
Set-ItemProperty -Path $pmStart -Name "HideFrequentlyUsedApps" -Type DWord -Value 1
Set-ItemProperty -Path $pmStart -Name "HideRecentlyAddedApps" -Type DWord -Value 1
Set-ItemProperty -Path $pmStart -Name "HideRecentJumplists" -Type DWord -Value 1
Set-ItemProperty -Path $pmStart -Name "ConfigureStartPins" -Type String -Value $pinsJson
Set-ItemProperty -Path $pmStart -Name "ConfigureStartPins_ProviderSet" -Type DWord -Value 1

$pmEdu = "HKLM:\SOFTWARE\Microsoft\PolicyManager\current\device\Education"
New-Item -Path $pmEdu -Force | Out-Null
Set-ItemProperty -Path $pmEdu -Name "IsEducationEnvironment" -Type DWord -Value 1

# 2. Group Policy Explorer keys (HKLM & HKCU)
foreach ($gp in @("HKLM:\SOFTWARE\Policies\Microsoft\Windows\Explorer", "HKCU:\Software\Policies\Microsoft\Windows\Explorer")) {
    New-Item -Path $gp -Force | Out-Null
    Set-ItemProperty -Path $gp -Name "HideRecommendedSection" -Type DWord -Value 1
    Set-ItemProperty -Path $gp -Name "HideRecommendedPersonalizedSites" -Type DWord -Value 1
    Set-ItemProperty -Path $gp -Name "HideCategoryView" -Type DWord -Value 1
    Set-ItemProperty -Path $gp -Name "NoStartMenuMorePrograms" -Type DWord -Value 2
    Set-ItemProperty -Path $gp -Name "HideRecentlyAddedApps" -Type DWord -Value 1
    Set-ItemProperty -Path $gp -Name "ConfigureStartPins" -Type String -Value $pinsJson
}

# 3. HKCU Start / Explorer Advanced keys
$adv = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Explorer\Advanced"
Set-ItemProperty -Path $adv -Name "Start_TrackProgs" -Type DWord -Value 0
Set-ItemProperty -Path $adv -Name "Start_TrackDocs" -Type DWord -Value 0
Set-ItemProperty -Path $adv -Name "Start_IrisRecommendations" -Type DWord -Value 0
Set-ItemProperty -Path $adv -Name "Start_AccountNotifications" -Type DWord -Value 0
Set-ItemProperty -Path $adv -Name "Start_Layout" -Type DWord -Value 1

$st = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Start"
Set-ItemProperty -Path $st -Name "ShowFrequentList" -Type DWord -Value 0
Set-ItemProperty -Path $st -Name "ShowRecentList" -Type DWord -Value 0

Stop-Process -Name "StartMenuExperienceHost" -Force -ErrorAction SilentlyContinue
Write-Output "START_POLICIES_APPLIED"
