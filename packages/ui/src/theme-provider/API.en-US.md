## API

Import `ThemeProvider`, `ThemeProviderProps`, `ThemeProviderDefaults`, `ThemeProviderInstance`, `StyleVarName`, `StyleVars`, `ThemeProviderMode`, and `ThemeProviderTheme` from `@cedar-design/ui-react/theme-provider`.

`ThemeProvider` scopes a theme to its content, including portalled popups that consume the theme context, while the page root keeps its own theme. Variable names accept either the full `--c-` prefix (`--c-${string}`) or a camelCase name with the library prefix (`c${Capitalize<string>}`); values use CSS strings with units where needed. To pass a variable to a portalled popup, set it via `styleVars` on the originating `ThemeProvider`.

### ThemeProvider Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `theme` | Accepts `'light'`, `'dark'`, or a preset variable map; omit to inherit the surrounding theme. A preset map can specify its color scheme via `--c-color-scheme`. | `'light' \| 'dark' \| StyleVars` | `-` |
| `styleVars` | Layers local CSS variables over inherited overrides; pass `null` to clear the local override and reveal inherited values. | `StyleVars \| null` | `{}` |
| `tag` | Wrapper HTML tag name rendered for the theme scope. | `string` | `'div'` |

### ThemeProvider Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered inside the theme scope. |

### ThemeProvider Methods

`ref` (`ThemeProviderInstance`, i.e., `HTMLElement`) forwards the wrapper DOM element created by `tag`.

### ThemeProvider Static Methods

| Method | Signature | Description |
| --- | --- | --- |
| `setPropsDefaults` | `(next: ThemeProviderDefaults) => void` | Configures default props for `ThemeProvider`. In `ThemeProviderDefaults`, `styleVars` accepts a variable map, `null`, or a pure function returning either (`StyleVars \| null \| (() => StyleVars \| null)`). Each provider using the default evaluates the factory function independently; an explicit map or `null` on an instance takes precedence. Reset with `ThemeProvider.setPropsDefaults({ styleVars: undefined })`. |

## Types

```ts
import {
  ThemeProvider,
  type StyleVarName,
  type StyleVars,
  type ThemeProviderDefaults,
  type ThemeProviderInstance,
  type ThemeProviderMode,
  type ThemeProviderProps,
  type ThemeProviderTheme,
} from '@cedar-design/ui-react'
```

```ts
export type StyleVarName = `--c-${string}` | `c${Capitalize<string>}`
export type StyleVars = Record<StyleVarName, string>
export type ThemeProviderMode = "light" | "dark"
export type ThemeProviderTheme = ThemeProviderMode | StyleVars
export type ThemeProviderInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
