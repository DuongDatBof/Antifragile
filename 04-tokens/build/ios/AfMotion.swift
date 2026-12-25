// GENERATED FILE — DO NOT EDIT MANUALLY. Source: 04-tokens/tokens.json
import SwiftUI

public enum AfMotion {
    public static let durationFast: Double = 0.15
    public static let durationMedium: Double = 0.25
    public static let durationLong: Double = 0.45
    public static let durationReduced: Double = 0

    public static let springFast: Animation = .snappy(duration: 0.25)
    public static let springDefault: Animation = .smooth(duration: 0.35)
    public static let springSlow: Animation = .spring(duration: 0.45, bounce: 0.15)

    public static func resolved(_ animation: Animation, reduceMotion: Bool) -> Animation? {
        reduceMotion ? nil : animation
    }
}
