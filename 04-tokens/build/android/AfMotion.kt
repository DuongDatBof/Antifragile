// GENERATED FILE — DO NOT EDIT MANUALLY. Source: 04-tokens/tokens.json
package com.antifragile.ds.theme

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.spring

object AfMotion {
    const val durationFast: Int = 150
    const val durationMedium: Int = 250
    const val durationLong: Int = 450
    const val durationReduced: Int = 0

    val easingStandard = CubicBezierEasing(0.2f, 0f, 0f, 1f)
    val easingEmphasized = CubicBezierEasing(0.2f, 0f, 0f, 1f)
    val easingEmphasizedDecelerate = CubicBezierEasing(0.05f, 0.7f, 0.1f, 1f)
    val easingEmphasizedAccelerate = CubicBezierEasing(0.3f, 0f, 0.8f, 0.15f)
    val easingLinear = CubicBezierEasing(0f, 0f, 1f, 1f)

    fun <T> springFast() = spring<T>(dampingRatio = 0.8f, stiffness = 800f)
    fun <T> springDefault() = spring<T>(dampingRatio = 0.8f, stiffness = 380f)
    fun <T> springSlow() = spring<T>(dampingRatio = 0.8f, stiffness = 200f)
}
