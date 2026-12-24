Use `CThemeProvider` at application roots and in subtrees. `theme` accepts `'light'` / `'dark'` or a brand preset object; `styleVars` accepts custom CSS variable overrides. Providers do not mutate `html`.

A provider around the application defines its global theme, while nested providers create local boundaries with the same inheritance rules without mutating `html` or affecting other application roots.

## Basic examples

### Switching presets

Switch between light and dark brand presets with `Themes.default.light` and `Themes.default.dark`.

<demo src="./__demos__/ThemesDemo.en-US.tsx"></demo>

### Variable overrides

Pass `styleVars` to override public CSS variables within a theme boundary; explicit overrides take precedence over preset defaults.

<demo src="../theme-provider/__demos__/ThemeVariables.en-US.tsx"></demo>

## Local themes

### Application roots and nesting

Scope themes to a subtree and nest overrides with `ThemeProvider`; popups portaled to `body` automatically inherit their owning provider's theme.

<demo src="../theme-provider/__demos__/ThemeNested.en-US.tsx"></demo>
