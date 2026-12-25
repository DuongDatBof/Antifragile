<#
.SYNOPSIS
  Zero-dependency W3C DTCG 2025.10 token-to-code generator for Antifragile Design System.
  Generates Android (Jetpack Compose) Kotlin files and iOS (SwiftUI) Swift files directly from 04-tokens/tokens.json.
#>
param(
  [string]$TokensPath = (Join-Path $PSScriptRoot "..\tokens.json"),
  [string]$OutRoot = (Join-Path $PSScriptRoot "..\build")
)

$ErrorActionPreference = "Stop"

$tokens = Get-Content $TokensPath -Raw -Encoding UTF8 | ConvertFrom-Json
$androidDir = Join-Path $OutRoot "android"
$iosDir = Join-Path $OutRoot "ios"
$webDir = Join-Path $OutRoot "web"
New-Item -ItemType Directory -Force -Path $androidDir | Out-Null
New-Item -ItemType Directory -Force -Path $iosDir | Out-Null
New-Item -ItemType Directory -Force -Path $webDir | Out-Null

function To-CamelCase($kebab) {
  $parts = $kebab -split '-'
  $res = $parts[0]
  for ($i = 1; $i -lt $parts.Length; $i++) {
    $p = $parts[$i]
    if ($p.Length -gt 0) { $res += $p.Substring(0,1).ToUpper() + $p.Substring(1) }
  }
  return $res
}

function Resolve-Hex($modeObj, $name) {
  $val = $modeObj.color.$name.'$value'
  if ($val -match '^\{global\.color\.(.+)\}$') {
    return $tokens.global.color.($Matches[1]).'$value'
  }
  return $val
}

function Hex-ToKotlinColor($hex) {
  $h = $hex.TrimStart('#').ToUpper()
  if ($h.Length -eq 6) { return "Color(0xFF$h)" }
  if ($h.Length -eq 8) {
    $rgb = $h.Substring(0,6)
    $a = $h.Substring(6,2)
    return "Color(0x$a$rgb)"
  }
  throw "Unsupported hex format: $hex"
}

function Hex-ToSwiftColor($hex) {
  $h = $hex.TrimStart('#').ToUpper()
  $r = [Math]::Round([Convert]::ToInt32($h.Substring(0,2),16) / 255.0, 4)
  $g = [Math]::Round([Convert]::ToInt32($h.Substring(2,2),16) / 255.0, 4)
  $b = [Math]::Round([Convert]::ToInt32($h.Substring(4,2),16) / 255.0, 4)
  $a = if ($h.Length -eq 8) { [Math]::Round([Convert]::ToInt32($h.Substring(6,2),16) / 255.0, 4) } else { 1.0 }
  return "Color(red: $r, green: $g, blue: $b, opacity: $a)"
}

function Strip-Px($val) { return ($val -replace 'px$','') }
function Strip-Ms($val) { return ($val -replace 'ms$','') }

# Collect canonical union of semantic color names (preserving light order + any dark-only like inverse-error)
$colorKeys = [System.Collections.Generic.List[string]]::new()
foreach ($p in $tokens.theme.light.color.PSObject.Properties) {
  if ($p.Name -ne '$type') { $colorKeys.Add($p.Name) }
}
foreach ($p in $tokens.theme.dark.color.PSObject.Properties) {
  if ($p.Name -ne '$type' -and -not $colorKeys.Contains($p.Name)) { $colorKeys.Add($p.Name) }
}

# ---------------- ANDROID: AfColors.kt ----------------
$ktFields = foreach ($k in $colorKeys) { "    val $(To-CamelCase $k): Color," }
$ktLight = foreach ($k in $colorKeys) {
  $hex = if ($tokens.theme.light.color.$k) { Resolve-Hex $tokens.theme.light $k } else { Resolve-Hex $tokens.theme.light "error" }
  "    $(To-CamelCase $k) = $(Hex-ToKotlinColor $hex),"
}
$ktDark = foreach ($k in $colorKeys) {
  $hex = if ($tokens.theme.dark.color.$k) { Resolve-Hex $tokens.theme.dark $k } else { Resolve-Hex $tokens.theme.dark "error" }
  "    $(To-CamelCase $k) = $(Hex-ToKotlinColor $hex),"
}

$afColorsKt = @"
// GENERATED FILE — DO NOT EDIT MANUALLY. Source: 04-tokens/tokens.json
package com.antifragile.ds.theme

import androidx.compose.runtime.Immutable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color

@Immutable
data class AfColorTokens(
$($ktFields -join "`n")
)

val AfLightColors = AfColorTokens(
$($ktLight -join "`n")
)

val AfDarkColors = AfColorTokens(
$($ktDark -join "`n")
)

val LocalAfColors = staticCompositionLocalOf { AfLightColors }
"@
Set-Content -Path (Join-Path $androidDir "AfColors.kt") -Value $afColorsKt -Encoding UTF8

function Resolve-TypeRef($ref) {
  if ($ref -match '^\{global\.typography\.([^.]+)\.([^}]+)\}$') {
    return $tokens.global.typography.($Matches[1]).($Matches[2]).'$value'
  }
  return $ref
}

# ---------------- ANDROID: AfTypography.kt ----------------
$ktTypeEntries = foreach ($p in $tokens.theme.android.typography.PSObject.Properties) {
  if ($p.Name -eq '$type') { continue }
  $v = $p.Value.'$value'
  $sz = Strip-Px (Resolve-TypeRef $v.fontSize)
  $lh = Strip-Px (Resolve-TypeRef $v.lineHeight)
  $tr = Strip-Px (Resolve-TypeRef $v.letterSpacing)
  $wtNum = Resolve-TypeRef $v.fontWeight
  $wt = switch ($wtNum) { 400 { "FontWeight.Normal" } 500 { "FontWeight.Medium" } 600 { "FontWeight.SemiBold" } 700 { "FontWeight.Bold" } default { "FontWeight.Normal" } }
  "    $(To-CamelCase $p.Name) = TextStyle(fontFamily = AfFontFamily, fontWeight = $wt, fontSize = $sz.sp, lineHeight = $lh.sp, letterSpacing = ($tr).sp),"
}

$afTypographyKt = @"
// GENERATED FILE — DO NOT EDIT MANUALLY. Source: 04-tokens/tokens.json
package com.antifragile.ds.theme

import androidx.compose.material3.Typography
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

val AfFontFamily = FontFamily.Default // Roboto + system Noto Sans KR fallback

val AfTypography = Typography(
$($ktTypeEntries -join "`n")
)
"@
Set-Content -Path (Join-Path $androidDir "AfTypography.kt") -Value $afTypographyKt -Encoding UTF8

# ---------------- ANDROID: AfDimensions.kt ----------------
$ktSpace = foreach ($p in $tokens.spacing.PSObject.Properties) { if ($p.Name -ne '$type') { "    val $(To-CamelCase $p.Name): Dp = $(Strip-Px $p.Value.'$value').dp" } }
$ktCorner = foreach ($p in $tokens.corner.PSObject.Properties) { if ($p.Name -ne '$type') { "    val $(To-CamelCase $p.Name): Dp = $(Strip-Px $p.Value.'$value').dp" } }
$ktLayout = foreach ($p in $tokens.layout.PSObject.Properties) { if ($p.Name -ne '$type') { "    val $(To-CamelCase $p.Name): Dp = $(Strip-Px $p.Value.'$value').dp" } }
$ktStroke = foreach ($p in $tokens.stroke.PSObject.Properties) { if ($p.Name -ne '$type') { "    val $(To-CamelCase $p.Name): Dp = $(Strip-Px $p.Value.'$value').dp" } }

$afDimensionsKt = @"
// GENERATED FILE — DO NOT EDIT MANUALLY. Source: 04-tokens/tokens.json
package com.antifragile.ds.theme

import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

object AfSpacing {
$($ktSpace -join "`n")
}

object AfCorners {
$($ktCorner -join "`n")
}

object AfLayout {
$($ktLayout -join "`n")
}

object AfStrokes {
$($ktStroke -join "`n")
}
"@
Set-Content -Path (Join-Path $androidDir "AfDimensions.kt") -Value $afDimensionsKt -Encoding UTF8

# ---------------- ANDROID: AfMotion.kt ----------------
$ktDur = foreach ($p in $tokens.motion.duration.PSObject.Properties) { if ($p.Name -ne '$type') { "    const val $(To-CamelCase $p.Name): Int = $(Strip-Ms $p.Value.'$value')" } }
$ktEase = foreach ($p in $tokens.motion.easing.PSObject.Properties) {
  if ($p.Name -ne '$type') {
    $c = $p.Value.'$value'
    "    val $(To-CamelCase $p.Name) = CubicBezierEasing($($c[0])f, $($c[1])f, $($c[2])f, $($c[3])f)"
  }
}

$afMotionKt = @"
// GENERATED FILE — DO NOT EDIT MANUALLY. Source: 04-tokens/tokens.json
package com.antifragile.ds.theme

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.spring

object AfMotion {
$($ktDur -join "`n")

$($ktEase -join "`n")

    fun <T> springFast() = spring<T>(dampingRatio = 0.8f, stiffness = 800f)
    fun <T> springDefault() = spring<T>(dampingRatio = 0.8f, stiffness = 380f)
    fun <T> springSlow() = spring<T>(dampingRatio = 0.8f, stiffness = 200f)
}
"@
Set-Content -Path (Join-Path $androidDir "AfMotion.kt") -Value $afMotionKt -Encoding UTF8

# ---------------- ANDROID: AfTheme.kt ----------------
$afThemeKt = @"
// GENERATED FILE — DO NOT EDIT MANUALLY. Source: 04-tokens/tokens.json
package com.antifragile.ds.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.ReadOnlyComposable

object AfTheme {
    val colors: AfColorTokens
        @Composable @ReadOnlyComposable get() = LocalAfColors.current
    val spacing: AfSpacing get() = AfSpacing
    val corners: AfCorners get() = AfCorners
    val layout: AfLayout get() = AfLayout
    val strokes: AfStrokes get() = AfStrokes
    val motion: AfMotion get() = AfMotion
}

@Composable
fun AfTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit,
) {
    val afColors = if (darkTheme) AfDarkColors else AfLightColors
    val m3Scheme = if (darkTheme) {
        darkColorScheme(
            primary = afColors.primary,
            onPrimary = afColors.onPrimary,
            primaryContainer = afColors.primaryContainer,
            onPrimaryContainer = afColors.onPrimaryContainer,
            secondary = afColors.secondary,
            onSecondary = afColors.onSecondary,
            secondaryContainer = afColors.secondaryContainer,
            onSecondaryContainer = afColors.onSecondaryContainer,
            error = afColors.error,
            onError = afColors.onError,
            errorContainer = afColors.errorContainer,
            onErrorContainer = afColors.onErrorContainer,
            surface = afColors.surface,
            onSurface = afColors.onSurface,
            onSurfaceVariant = afColors.onSurfaceVariant,
            surfaceContainerLowest = afColors.surfaceContainerLowest,
            surfaceContainerLow = afColors.surfaceContainerLow,
            surfaceContainer = afColors.surfaceContainer,
            surfaceContainerHigh = afColors.surfaceContainerHigh,
            surfaceContainerHighest = afColors.surfaceContainerHighest,
            outline = afColors.outline,
            outlineVariant = afColors.outlineVariant,
            inverseSurface = afColors.inverseSurface,
            inverseOnSurface = afColors.inverseOnSurface,
            inversePrimary = afColors.inversePrimary,
            scrim = afColors.scrim,
        )
    } else {
        lightColorScheme(
            primary = afColors.primary,
            onPrimary = afColors.onPrimary,
            primaryContainer = afColors.primaryContainer,
            onPrimaryContainer = afColors.onPrimaryContainer,
            secondary = afColors.secondary,
            onSecondary = afColors.onSecondary,
            secondaryContainer = afColors.secondaryContainer,
            onSecondaryContainer = afColors.onSecondaryContainer,
            error = afColors.error,
            onError = afColors.onError,
            errorContainer = afColors.errorContainer,
            onErrorContainer = afColors.onErrorContainer,
            surface = afColors.surface,
            onSurface = afColors.onSurface,
            onSurfaceVariant = afColors.onSurfaceVariant,
            surfaceContainerLowest = afColors.surfaceContainerLowest,
            surfaceContainerLow = afColors.surfaceContainerLow,
            surfaceContainer = afColors.surfaceContainer,
            surfaceContainerHigh = afColors.surfaceContainerHigh,
            surfaceContainerHighest = afColors.surfaceContainerHighest,
            outline = afColors.outline,
            outlineVariant = afColors.outlineVariant,
            inverseSurface = afColors.inverseSurface,
            inverseOnSurface = afColors.inverseOnSurface,
            inversePrimary = afColors.inversePrimary,
            scrim = afColors.scrim,
        )
    }

    CompositionLocalProvider(LocalAfColors provides afColors) {
        MaterialTheme(
            colorScheme = m3Scheme,
            typography = AfTypography,
            content = content,
        )
    }
}
"@
Set-Content -Path (Join-Path $androidDir "AfTheme.kt") -Value $afThemeKt -Encoding UTF8

# ---------------- iOS: AfColors.swift ----------------
$swFields = foreach ($k in $colorKeys) { "    public let $(To-CamelCase $k): Color" }
$swLight = foreach ($k in $colorKeys) {
  $hex = if ($tokens.theme.light.color.$k) { Resolve-Hex $tokens.theme.light $k } else { Resolve-Hex $tokens.theme.light "error" }
  "        $(To-CamelCase $k): $(Hex-ToSwiftColor $hex),"
}
$swDark = foreach ($k in $colorKeys) {
  $hex = if ($tokens.theme.dark.color.$k) { Resolve-Hex $tokens.theme.dark $k } else { Resolve-Hex $tokens.theme.dark "error" }
  "        $(To-CamelCase $k): $(Hex-ToSwiftColor $hex),"
}
$swLightStr = ($swLight -join "`n").TrimEnd(',')
$swDarkStr = ($swDark -join "`n").TrimEnd(',')

$afColorsSwift = @"
// GENERATED FILE — DO NOT EDIT MANUALLY. Source: 04-tokens/tokens.json
import SwiftUI

public struct AfColorTokens: Sendable, Equatable {
$($swFields -join "`n")

    public static let light = AfColorTokens(
$swLightStr
    )

    public static let dark = AfColorTokens(
$swDarkStr
    )
}
"@
Set-Content -Path (Join-Path $iosDir "AfColors.swift") -Value $afColorsSwift -Encoding UTF8

# ---------------- iOS: AfTypography.swift ----------------
$swTypeEntries = foreach ($p in $tokens.theme.ios.typography.PSObject.Properties) {
  if ($p.Name -eq '$type') { continue }
  $v = $p.Value.'$value'
  $sz = Strip-Px (Resolve-TypeRef $v.fontSize)
  $wNum = Resolve-TypeRef $v.fontWeight
  $wt = switch ($wNum) { 400 { ".regular" } 500 { ".medium" } 600 { ".semibold" } 700 { ".bold" } default { ".regular" } }
  "    public static let $(To-CamelCase $p.Name): Font = .system(size: $sz, weight: $wt)"
}

$afTypographySwift = @"
// GENERATED FILE — DO NOT EDIT MANUALLY. Source: 04-tokens/tokens.json
import SwiftUI

public enum AfTypography {
$($swTypeEntries -join "`n")
}
"@
Set-Content -Path (Join-Path $iosDir "AfTypography.swift") -Value $afTypographySwift -Encoding UTF8

# ---------------- iOS: AfDimensions.swift ----------------
$swSpace = foreach ($p in $tokens.spacing.PSObject.Properties) { if ($p.Name -ne '$type') { "    public static let $(To-CamelCase $p.Name): CGFloat = $(Strip-Px $p.Value.'$value')" } }
$swCorner = foreach ($p in $tokens.corner.PSObject.Properties) { if ($p.Name -ne '$type') { "    public static let $(To-CamelCase $p.Name): CGFloat = $(Strip-Px $p.Value.'$value')" } }
$swLayout = foreach ($p in $tokens.layout.PSObject.Properties) { if ($p.Name -ne '$type') { "    public static let $(To-CamelCase $p.Name): CGFloat = $(Strip-Px $p.Value.'$value')" } }
$swStroke = foreach ($p in $tokens.stroke.PSObject.Properties) { if ($p.Name -ne '$type') { "    public static let $(To-CamelCase $p.Name): CGFloat = $(Strip-Px $p.Value.'$value')" } }

$afDimensionsSwift = @"
// GENERATED FILE — DO NOT EDIT MANUALLY. Source: 04-tokens/tokens.json
import CoreGraphics

public enum AfSpacing {
$($swSpace -join "`n")
}

public enum AfCorners {
$($swCorner -join "`n")
}

public enum AfLayout {
$($swLayout -join "`n")
}

public enum AfStrokes {
$($swStroke -join "`n")
}
"@
Set-Content -Path (Join-Path $iosDir "AfDimensions.swift") -Value $afDimensionsSwift -Encoding UTF8

# ---------------- iOS: AfMotion.swift ----------------
$swDur = foreach ($p in $tokens.motion.duration.PSObject.Properties) {
  if ($p.Name -ne '$type') {
    $sec = [Math]::Round([double](Strip-Ms $p.Value.'$value') / 1000.0, 3)
    "    public static let $(To-CamelCase $p.Name): Double = $sec"
  }
}

$afMotionSwift = @"
// GENERATED FILE — DO NOT EDIT MANUALLY. Source: 04-tokens/tokens.json
import SwiftUI

public enum AfMotion {
$($swDur -join "`n")

    public static let springFast: Animation = .snappy(duration: 0.25)
    public static let springDefault: Animation = .smooth(duration: 0.35)
    public static let springSlow: Animation = .spring(duration: 0.45, bounce: 0.15)

    public static func resolved(_ animation: Animation, reduceMotion: Bool) -> Animation? {
        reduceMotion ? nil : animation
    }
}
"@
Set-Content -Path (Join-Path $iosDir "AfMotion.swift") -Value $afMotionSwift -Encoding UTF8

# ---------------- iOS: AfTheme.swift ----------------
$afThemeSwift = @"
// GENERATED FILE — DO NOT EDIT MANUALLY. Source: 04-tokens/tokens.json
import SwiftUI

public struct AfTheme: Sendable, Equatable {
    public let colors: AfColorTokens

    public static let light = AfTheme(colors: .light)
    public static let dark = AfTheme(colors: .dark)
}

private struct AfThemeKey: EnvironmentKey {
    static let defaultValue: AfTheme = .light
}

public extension EnvironmentValues {
    var afTheme: AfTheme {
        get { self[AfThemeKey.self] }
        set { self[AfThemeKey.self] = newValue }
    }
}

public struct AfThemeModifier: ViewModifier {
    @Environment(\.colorScheme) private var colorScheme
    private let overrideTheme: AfTheme?

    public init(theme: AfTheme? = nil) {
        self.overrideTheme = theme
    }

    public func body(content: Content) -> some View {
        let resolved = overrideTheme ?? (colorScheme == .dark ? .dark : .light)
        content
            .environment(\.afTheme, resolved)
            .tint(resolved.colors.primary)
    }
}

public extension View {
    func afTheme(_ theme: AfTheme? = nil) -> some View {
        modifier(AfThemeModifier(theme: theme))
    }
}
"@
Set-Content -Path (Join-Path $iosDir "AfTheme.swift") -Value $afThemeSwift -Encoding UTF8

# ---------------- WEB: af-tokens.css ----------------
$cssLightColors = foreach ($k in $colorKeys) {
  $hex = if ($tokens.theme.light.color.$k) { Resolve-Hex $tokens.theme.light $k } else { Resolve-Hex $tokens.theme.light "error" }
  "  --af-$($k): $hex;"
}
$cssDarkColors = foreach ($k in $colorKeys) {
  $hex = if ($tokens.theme.dark.color.$k) { Resolve-Hex $tokens.theme.dark $k } else { Resolve-Hex $tokens.theme.dark "error" }
  "  --af-$($k): $hex;"
}
$cssSpace = foreach ($p in $tokens.spacing.PSObject.Properties) { if ($p.Name -ne '$type') { "  --af-$($p.Name): $($p.Value.'$value');" } }
$cssCorner = foreach ($p in $tokens.corner.PSObject.Properties) { if ($p.Name -ne '$type') { "  --af-$($p.Name): $($p.Value.'$value');" } }
$cssLayout = foreach ($p in $tokens.layout.PSObject.Properties) { if ($p.Name -ne '$type') { "  --af-$($p.Name): $($p.Value.'$value');" } }
$cssStroke = foreach ($p in $tokens.stroke.PSObject.Properties) { if ($p.Name -ne '$type') { "  --af-$($p.Name): $($p.Value.'$value');" } }
$cssDur = foreach ($p in $tokens.motion.duration.PSObject.Properties) { if ($p.Name -ne '$type') { "  --af-motion-$($p.Name): $($p.Value.'$value');" } }
$cssEase = foreach ($p in $tokens.motion.easing.PSObject.Properties) { if ($p.Name -ne '$type') { "  --af-motion-$($p.Name): cubic-bezier($($p.Value.'$value' -join ', '));" } }
$cssShadows = foreach ($p in $tokens.elevation.PSObject.Properties) {
  if ($p.Name -ne '$type') {
    $s = $p.Value.'$value'
    "  --af-shadow-$($p.Name): $($s.offsetX) $($s.offsetY) $($s.blur) $($s.spread) $($s.color);"
  }
}

$afTokensCss = @"
/* GENERATED FILE — DO NOT EDIT MANUALLY. Source: 04-tokens/tokens.json */
:root {
  --af-font-sans: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --af-font-mono: ui-monospace, SFMono-Regular, "JetBrains Mono", Menlo, Consolas, monospace;

  /* Spacing */
$($cssSpace -join "`n")

  /* Corner Radius */
$($cssCorner -join "`n")

  /* Layout & Breakpoints */
$($cssLayout -join "`n")

  /* Stroke Width */
$($cssStroke -join "`n")

  /* Motion */
$($cssDur -join "`n")
$($cssEase -join "`n")

  /* Elevation */
$($cssShadows -join "`n")

  /* Light Mode Semantic Colors */
$($cssLightColors -join "`n")
}

[data-theme="dark"] {
  /* Dark Mode Semantic Colors */
$($cssDarkColors -join "`n")
}
"@
Set-Content -Path (Join-Path $webDir "af-tokens.css") -Value $afTokensCss -Encoding UTF8

# ---------------- WEB: af-tokens.ts ----------------
$tsLight = foreach ($k in $colorKeys) {
  $hex = if ($tokens.theme.light.color.$k) { Resolve-Hex $tokens.theme.light $k } else { Resolve-Hex $tokens.theme.light "error" }
  "  $(To-CamelCase $k): '$hex',"
}
$tsDark = foreach ($k in $colorKeys) {
  $hex = if ($tokens.theme.dark.color.$k) { Resolve-Hex $tokens.theme.dark $k } else { Resolve-Hex $tokens.theme.dark "error" }
  "  $(To-CamelCase $k): '$hex',"
}
$tsSpace = foreach ($p in $tokens.spacing.PSObject.Properties) { if ($p.Name -ne '$type') { "  $(To-CamelCase $p.Name): '$($p.Value.'$value')'," } }
$tsLayout = foreach ($p in $tokens.layout.PSObject.Properties) { if ($p.Name -ne '$type') { "  $(To-CamelCase $p.Name): '$($p.Value.'$value')'," } }

$afTokensTs = @"
// GENERATED FILE — DO NOT EDIT MANUALLY. Source: 04-tokens/tokens.json
export const afLightColors = {
$($tsLight -join "`n")
} as const;

export const afDarkColors = {
$($tsDark -join "`n")
} as const;

export const afSpacing = {
$($tsSpace -join "`n")
} as const;

export const afLayout = {
$($tsLayout -join "`n")
} as const;
"@
Set-Content -Path (Join-Path $webDir "af-tokens.ts") -Value $afTokensTs -Encoding UTF8

Write-Host "[OK] Generated Android (5 Kotlin), iOS (5 Swift), and Web (2 CSS/TS) files in $OutRoot"
