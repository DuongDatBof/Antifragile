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
