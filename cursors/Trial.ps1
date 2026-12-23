param([switch]$Restore,[switch]$Check)
$ErrorActionPreference='Stop'
$dest=Join-Path $env:LOCALAPPDATA 'Cursors\Hack-HD-Full-1'
$backup=Join-Path $dest 'previous.json'
$name='Hack HD Full 1'
$key=[Microsoft.Win32.Registry]::CurrentUser.OpenSubKey('Control Panel\Cursors',$true)
if($null -eq $key){throw 'Cannot open the current user cursor settings.'}
$roles='Arrow','Help','AppStarting','Wait','Crosshair','IBeam','NWPen','No','SizeNS','SizeWE','SizeNWSE','SizeNESW','SizeAll','UpArrow','Hand','Pin','Person'
$map=@{Arrow='Normal';Hand='Link';Wait='Busy';IBeam='Text';SizeWE='Horizontal';Crosshair='Precision';AppStarting='Working';Help='Help';No='Unavailable';SizeNS='Vertical';SizeNWSE='NWSE';SizeNESW='NESW';SizeAll='Move';UpArrow='Alternate';NWPen='Handwriting';Pin='Location';Person='Person'}
Add-Type -TypeDefinition 'using System.Runtime.InteropServices; public class HackTrial03 { [DllImport("user32.dll")] public static extern bool SystemParametersInfoW(uint a,uint b,System.IntPtr c,uint d); }'
function Set-TrialValues($values){
 foreach($r in $map.Keys){
  if($null -eq $values.$r){$key.DeleteValue($r,$false)}
  else{$key.SetValue($r,$values.$r,[Microsoft.Win32.RegistryValueKind]::ExpandString)}
 }
 $key.SetValue('',[string]$values.Scheme)
 if(![HackTrial03]::SystemParametersInfoW(87,0,[IntPtr]::Zero,0)){throw 'Windows cursor refresh failed'}
}
$old=@{Scheme=$key.GetValue('')}
$next=@{Scheme=$name}
foreach($r in $map.Keys){
 $old[$r]=$key.GetValue($r,$null,[Microsoft.Win32.RegistryValueOptions]::DoNotExpandEnvironmentNames)
 $file=$map[$r]+'.ani'
 if(!$Restore -and !(Test-Path -LiteralPath (Join-Path $PSScriptRoot $file))){throw 'Extract the entire zip first'}
 $next[$r]=Join-Path $dest $file
}
if($Check){$next;return}
if($Restore){
 if($old.Scheme -ne $name){throw 'Hack HD Full 1 is not active'}
 Set-TrialValues (Get-Content -LiteralPath $backup -Raw -Encoding UTF8 | ConvertFrom-Json)
 return
}
# Windows may not have any user-defined schemes yet.
$schemes=$key.CreateSubKey('Schemes')
if($null -eq $schemes){throw 'Cannot create the current user cursor schemes key.'}
New-Item -Type Directory -Force -Path $dest | Out-Null
if($old.Scheme -ne $name){$old | ConvertTo-Json | Set-Content -LiteralPath $backup -Encoding UTF8}
foreach($r in $map.Keys){Copy-Item -LiteralPath (Join-Path $PSScriptRoot ($map[$r]+'.ani')) -Destination $next[$r] -Force}
$list=foreach($r in $roles){if($map.ContainsKey($r)){$next[$r]}else{$key.GetValue($r,'')}}
$schemes.SetValue($name,($list -join ','),[Microsoft.Win32.RegistryValueKind]::ExpandString)
try{Set-TrialValues $next}catch{Set-TrialValues $old;throw}
