## ThemeProvider API

Import `ThemeProvider`, `ThemeProviderProps`, `ThemeProviderDefaults`, `ThemeProviderInstance`, `StyleVarName`, `StyleVars`, `ThemeProviderMode`, and `ThemeProviderTheme` from `@cedar-design/ui-react/theme-provider`.

`ThemeProvider` scopes a theme to its content, including portalled popups that consume the theme context, while the page root keeps its own theme. Variable names accept either the full `--c-` prefix (`--c-${string}`) or a camelCase name with the library prefix (`c${Capitalize<string>}`); values use CSS strings with units where needed. To pass a variable to a portalled popup, set it via `styleVars` on the originating `ThemeProvider`.

### ThemeProvider Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `theme` | `'light' \| 'dark' \| StyleVars` | `-` | Accepts `'light'`, `'dark'`, or a preset variable map; omit to inherit the surrounding theme. A preset map can specify its color scheme via `--c-color-scheme`. |
| `styleVars` | `StyleVars \| null` | `{}` | Layers local CSS variables over inherited overrides; pass `null` to clear the local override and reveal inherited values. |
| `tag` | `string` | `'div'` | Wrapper HTML tag name rendered for the theme scope. |

### ThemeProvider Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered inside the theme scope. |

### ThemeProvider Ref

`ref` (`ThemeProviderInstance`, i.e., `HTMLElement`) forwards the wrapper DOM element created by `tag`.

### ThemeProvider Static Methods

| Method | Signature | Description |
| --- | --- | --- |
| `setPropsDefaults` | `(next: ThemeProviderDefaults) => void` | Configures default props for `ThemeProvider`. In `ThemeProviderDefaults`, `styleVars` accepts a variable map, `null`, or a pure function returning either (`StyleVars \| null \| (() => StyleVars \| null)`). Each provider using the default evaluates the factory function independently; an explicit map or `null` on an instance takes precedence. Reset with `ThemeProvider.setPropsDefaults({ styleVars: undefined })`. |
