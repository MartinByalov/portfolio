$ErrorActionPreference = 'SilentlyContinue'
$isAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
Write-Output "IsAdmin=$isAdmin"

$u = Get-LocalUser -Name 'Tutorial' -ErrorAction SilentlyContinue
if ($u) {
    Rename-LocalUser -Name 'Tutorial' -NewName 'Admin'
}
$a = Get-LocalUser -Name 'Admin' -ErrorAction SilentlyContinue
if ($a) {
    Set-LocalUser -Name 'Admin' -FullName 'Admin'
}

if (-not (Test-Path 'C:\Users\Admin')) {
    cmd.exe /c "mklink /J C:\Users\Admin C:\Users\Tutorial" | Out-Null
}

Get-ChildItem 'HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\ProfileList' | ForEach-Object {
    $p = (Get-ItemProperty $_.PSPath).ProfileImagePath
    if ($p -match 'Tutorial') {
        Set-ItemProperty -Path $_.PSPath -Name ProfileImagePath -Value 'C:\Users\Admin'
    }
}

$profiles = (Get-ChildItem 'HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\ProfileList' | ForEach-Object { (Get-ItemProperty $_.PSPath).ProfileImagePath }) -join ', '
$users = (Get-LocalUser | Where-Object { $_.Enabled } | ForEach-Object { "$($_.Name) ($($_.FullName))" }) -join ', '
Write-Output "ActiveUsers=$users"
Write-Output "Profiles=$profiles"
