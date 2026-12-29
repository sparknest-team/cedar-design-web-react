Brand customization must coordinate container surfaces, foreground contrast, control borders, interactive states, and `document.body`-portalled popups together. Cedar shares a four-layer semantic token architecture with Maple and scopes light/dark presets or custom brand seeds to any React subtree via `<ThemeProvider>` without mutating `<html>`.

## 1. Switch Light and Dark Theme Presets

Toggle between `Themes.default.light` and `Themes.default.dark` to inspect coordinated button, surface, and typography contrast within the scoped preview:

<demo src="../src/themes/__demos__/ThemesDemo.en-US.tsx"></demo>

## 2. Inspect Popups and Field States Under Active Themes

Open the selection popup below to verify active highlights, selected tags, disabled states, and read-only contrast under the active theme:

<demo src="../src/select/__demos__/SelectFieldStates.en-US.tsx"></demo>

## 3. Scoped Variable Overrides on a Single Page

Layer public CSS tokens locally with `<ThemeProvider styleVars={{ ... }}>` and compare components inside and outside the boundary—including portalled dropdown menus:

<demo src="../src/theme-provider/__demos__/ThemeVariables.en-US.tsx"></demo>

Further reading: [Theming](doc:themes) · [Design Tokens and CSS Variables](doc:guide/design-tokens) · [Color utilities](doc:guide/style/color)

[Back to Features and scenarios](doc:showcase) · [Next: Async selection →](doc:showcase/async-selection)
