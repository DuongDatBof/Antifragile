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
