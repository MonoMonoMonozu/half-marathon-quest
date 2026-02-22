$p = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
$env:Path = $p
Set-Location $env:USERPROFILE\Desktop\half-marathon-quest
npm run build
