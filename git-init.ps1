$p = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
$env:Path = $p
Set-Location $env:USERPROFILE\Desktop\half-marathon-quest
git init
git add .
git commit -m "Initial commit: Half Marathon Quest"
