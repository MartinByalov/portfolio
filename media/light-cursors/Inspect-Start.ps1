$ErrorActionPreference = 'SilentlyContinue'
$p = "$env:LOCALAPPDATA\Packages\Microsoft.Windows.StartMenuExperienceHost_cw5n1h2txyewy\LocalState\start2.bin"
$bytes = [System.IO.File]::ReadAllBytes($p)
$str = [System.Text.Encoding]::Unicode.GetString($bytes)
[regex]::Matches($str, '[A-Za-z0-9_.!\\:-]{5,100}') | ForEach-Object { $_.Value }
