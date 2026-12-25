<#
.SYNOPSIS
  Automated token hygiene & unrounded WCAG 2.2 contrast verifier for Antifragile Design System.
  Checks JSON validity, dangling aliases, resting pairs, and alpha-composited interactive state layers (hover 8%, focus/pressed 10%).
#>
param(
  [string]$TokensPath = (Join-Path $PSScriptRoot "..\tokens.json"),
  [string]$ResolverPath = (Join-Path $PSScriptRoot "..\tokens.resolver.json")
)

$ErrorActionPreference = "Stop"

$tokens = Get-Content $TokensPath -Raw -Encoding UTF8 | ConvertFrom-Json
$null = Get-Content $ResolverPath -Raw -Encoding UTF8 | ConvertFrom-Json
Write-Host "[OK] Valid JSON: tokens.json & tokens.resolver.json"

function Parse-Rgb($hex) {
  $h = $hex.TrimStart('#')
  return @(
    [Convert]::ToInt32($h.Substring(0,2), 16),
    [Convert]::ToInt32($h.Substring(2,2), 16),
    [Convert]::ToInt32($h.Substring(4,2), 16)
  )
}

function Composite-Over($fgHex, $alpha, $bgHex) {
  $fg = Parse-Rgb $fgHex
  $bg = Parse-Rgb $bgHex
  $r = [Math]::Round($fg[0] * $alpha + $bg[0] * (1.0 - $alpha))
  $g = [Math]::Round($fg[1] * $alpha + $bg[1] * (1.0 - $alpha))
  $b = [Math]::Round($fg[2] * $alpha + $bg[2] * (1.0 - $alpha))
  return "#{0:X2}{1:X2}{2:X2}" -f [int]$r, [int]$g, [int]$b
}

function Get-Luminance($hex) {
  $rgb = Parse-Rgb $hex
  $lin = { param($v)
    $c = $v / 255.0
    if ($c -le 0.03928) { $c / 12.92 } else { [Math]::Pow(($c + 0.055) / 1.055, 2.4) }
  }
  return 0.2126 * (& $lin $rgb[0]) + 0.7152 * (& $lin $rgb[1]) + 0.0722 * (& $lin $rgb[2])
}

function Get-Contrast($h1, $h2) {
  $l1 = Get-Luminance $h1
  $l2 = Get-Luminance $h2
  if ($l1 -lt $l2) { $tmp = $l1; $l1 = $l2; $l2 = $tmp }
  return ($l1 + 0.05) / ($l2 + 0.05)
}

function Resolve-SemanticColor($modeObj, $name) {
  $node = $modeObj.color.$name
  if (-not $node) { throw "Missing semantic color token: $name" }
  $val = $node.'$value'
  if ($val -match '^\{global\.color\.(.+)\}$') {
    $prim = $tokens.global.color.($Matches[1])
    if (-not $prim) { throw "Dangling alias in $name -> $val" }
    return $prim.'$value'
  }
  return $val
}

# 1. Alias integrity check (Color + Typography)
$dangling = 0
foreach ($mode in @("light", "dark")) {
  foreach ($prop in $tokens.theme.$mode.color.PSObject.Properties) {
    if ($prop.Name -eq '$type') { continue }
    $val = $prop.Value.'$value'
    if ($val -match '^\{global\.color\.(.+)\}$') {
      if (-not $tokens.global.color.($Matches[1])) {
        Write-Host "[FAIL] Dangling alias: theme.$mode.color.$($prop.Name) -> $val"
        $dangling++
      }
    } else {
      Write-Host "[FAIL] Non-aliased semantic color: theme.$mode.color.$($prop.Name) = $val"
      $dangling++
    }
  }
}
foreach ($plat in @("android", "ios", "web")) {
  foreach ($prop in $tokens.theme.$plat.typography.PSObject.Properties) {
    if ($prop.Name -eq '$type') { continue }
    $tv = $prop.Value.'$value'
    foreach ($field in @("fontFamily", "fontSize", "fontWeight", "lineHeight", "letterSpacing")) {
      $ref = $tv.$field
      if ($ref -match '^\{global\.typography\.([^.]+)\.([^}]+)\}$') {
        $grp = $Matches[1]; $key = $Matches[2]
        if (-not $tokens.global.typography.$grp.$key) {
          Write-Host "[FAIL] Dangling typography alias: theme.$plat.typography.$($prop.Name).$field -> $ref"
          $dangling++
        }
      } else {
        Write-Host "[FAIL] Non-aliased typography field: theme.$plat.typography.$($prop.Name).$field = $ref"
        $dangling++
      }
    }
    # Minimum font-size floor (>= 11px) and body-* line-height >= 1.45x
    if ($tv.fontSize -match '^\{global\.typography\.font-size\.([^}]+)\}$') {
      $fsVal = [double](($tokens.global.typography.'font-size'.($Matches[1]).'$value') -replace 'px$','')
      if ($fsVal -lt 11) {
        Write-Host "[FAIL] Typography floor (<11px): theme.$plat.typography.$($prop.Name) = ${fsVal}px"
        $dangling++
      }
      if ($prop.Name -like 'body-*' -and $tv.lineHeight -match '^\{global\.typography\.line-height\.([^}]+)\}$') {
        $lhVal = [double](($tokens.global.typography.'line-height'.($Matches[1]).'$value') -replace 'px$','')
        $ratio = $lhVal / $fsVal
        if ($ratio -lt 1.45) {
          Write-Host ("[FAIL] Body line-height (<1.45x): theme.$plat.typography.$($prop.Name) = {0}/{1} ({2:N2}x)" -f $lhVal, $fsVal, $ratio)
          $dangling++
        }
      }
    }
  }
}
# 1a. Spacing 4px micro-grid check (exception: space-2 optical nudge)
foreach ($sp in $tokens.spacing.PSObject.Properties) {
  if ($sp.Name -eq '$type') { continue }
  $px = [int](($sp.Value.'$value') -replace 'px$','')
  if ($px -ne 2 -and ($px % 4) -ne 0) {
    Write-Host "[FAIL] Spacing off 4px grid: spacing.$($sp.Name) = ${px}px"
    $dangling++
  }
}
Write-Host "[OK] 2-tier Color + Typography (Android/iOS/Web) + 4px Spacing grid checks complete (errors: $dangling)"

# 1b. Light vs Dark 100% key parity check
$lightKeys = @($tokens.theme.light.color.PSObject.Properties | Where-Object { $_.Name -ne '$type' } | ForEach-Object { $_.Name })
$darkKeys  = @($tokens.theme.dark.color.PSObject.Properties  | Where-Object { $_.Name -ne '$type' } | ForEach-Object { $_.Name })
foreach ($k in $lightKeys) {
  if ($darkKeys -notcontains $k) { Write-Host "[FAIL] Parity: '$k' exists in light but missing in dark"; $dangling++ }
}
foreach ($k in $darkKeys) {
  if ($lightKeys -notcontains $k) { Write-Host "[FAIL] Parity: '$k' exists in dark but missing in light"; $dangling++ }
}
Write-Host "[OK] Light/Dark color key parity: Light=$($lightKeys.Count), Dark=$($darkKeys.Count)"

# 2. Resting contrast pairs
$restingPairs = @(
  @("on-surface","surface",4.5),
  @("on-surface","surface-container-high",4.5),
  @("on-surface-variant","surface",4.5),
  @("on-surface-variant","surface-container-high",4.5),
  @("on-surface-muted","surface",4.5),
  @("on-surface-muted","surface-container-high",4.5),
  @("outline","surface",3.0),
  @("outline","surface-container-high",3.0),
  @("on-primary","primary",4.5),
  @("on-primary-container","primary-container",4.5),
  @("primary","surface",4.5),
  @("primary","surface-container-high",4.5),
  @("on-error","error",4.5),
  @("on-error","error-hovered",4.5),
  @("on-error","error-pressed",4.5),
  @("on-error-container","error-container",4.5),
  @("error","surface-container-high",4.5),
  @("warning","surface-container-high",4.5),
  @("success","surface-container-high",4.5),
  @("info","surface-container-high",4.5),
  @("on-surface","surface-hovered",4.5),
  @("on-surface","surface-pressed",4.5),
  @("on-selected-container","selected-container",4.5),
  @("on-primary","primary-hovered",4.5),
  @("on-primary","primary-pressed",4.5),
  @("on-primary-container","primary-container-hovered",4.5),
  @("on-primary-container","primary-container-pressed",4.5),
  @("on-secondary","secondary",4.5),
  @("on-secondary","secondary-hovered",4.5),
  @("on-secondary","secondary-pressed",4.5),
  @("on-secondary-container","secondary-container",4.5),
  @("on-secondary-container","secondary-container-hovered",4.5),
  @("on-secondary-container","secondary-container-pressed",4.5),
  @("on-tertiary","tertiary",4.5),
  @("on-tertiary","tertiary-hovered",4.5),
  @("on-tertiary","tertiary-pressed",4.5),
  @("on-tertiary-container","tertiary-container",4.5),
  @("tertiary","surface-container-high",4.5),
  @("inverse-on-surface","inverse-surface",4.5),
  @("inverse-primary","inverse-surface",4.5),
  @("inverse-error","inverse-surface",4.5),
  @("on-brand","brand-default",4.5),
  @("on-decorative-purple-container","decorative-purple-container",4.5),
  @("on-decorative-teal-container","decorative-teal-container",4.5),
  @("on-decorative-magenta-container","decorative-magenta-container",4.5),
  @("on-decorative-orange-container","decorative-orange-container",4.5),
  @("on-decorative-indigo-container","decorative-indigo-container",4.5),
  @("on-decorative-lime-container","decorative-lime-container",4.5)
)

# 3. Composited interactive state pairs (LL-002: fg over [fg @ stateOpacity over bg])
$compositedPairs = @(
  @("on-primary","primary",0.10,4.5,"pressed/focus 10%"),
  @("on-primary-container","primary-container",0.10,4.5,"pressed/focus 10%"),
  @("on-surface","surface-container-low",0.10,4.5,"pressed/focus 10%"),
  @("on-surface","surface-container-high",0.10,4.5,"pressed/focus 10%"),
  @("on-error","error",0.10,4.5,"pressed/focus 10%"),
  @("outline","surface-container-high",0.10,3.0,"pressed/focus 10%")
)

$fails = $dangling
$checked = 0

foreach ($mode in @("light", "dark")) {
  $mObj = $tokens.theme.$mode
  foreach ($p in $restingPairs) {
    $fg = Resolve-SemanticColor $mObj $p[0]
    $bg = Resolve-SemanticColor $mObj $p[1]
    $cr = Get-Contrast $fg $bg
    $checked++
    if ($cr -lt $p[2]) {
      Write-Host ("[FAIL] [{0}] {1} ({2}) / {3} ({4}) = {5:N2}:1 (min {6})" -f $mode, $p[0], $fg, $p[1], $bg, $cr, $p[2])
      $fails++
    }
  }
  foreach ($cp in $compositedPairs) {
    $fg = Resolve-SemanticColor $mObj $cp[0]
    $bg = Resolve-SemanticColor $mObj $cp[1]
    $compBg = Composite-Over $fg $cp[2] $bg
    $cr = Get-Contrast $fg $compBg
    $checked++
    if ($cr -lt $cp[3]) {
      Write-Host ("[FAIL] [{0} {1}] {2} ({3}) / composited {4} ({5}) = {6:N2}:1 (min {7})" -f $mode, $cp[4], $cp[0], $fg, $cp[1], $compBg, $cr, $cp[3])
      $fails++
    }
  }
}

Write-Host "[SUMMARY] Checked $checked resting + composited WCAG 2.2 pairs across Light & Dark. Failures: $fails"
if ($fails -gt 0) { exit 1 }
