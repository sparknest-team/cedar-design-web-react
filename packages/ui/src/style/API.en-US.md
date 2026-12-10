## Stylesheet Entry

Import `@cedar-design/ui-react/style` or `@cedar-design/ui-react/style.css` in your application entry to load component styles, theme variables, and built-in utility classes. When importing an individual component on demand, you can import that component's own stylesheet entry instead. The utility classes below rely on the full stylesheet and read from the active theme variables; use `ThemeProvider` to scope light mode, dark mode, or variable overrides to a specific region.

### Color and Theme Utilities

| Class | CSS Property | Description |
| --- | --- | --- |
| `c-text-1` | `color` | Primary text color (reads `--c-color-text-1`). |
| `c-text-2` | `color` | Secondary text color (reads `--c-color-text-2`). |
| `c-text-3` | `color` | Tertiary text color (reads `--c-color-text-3`). |
| `c-text-4` | `color` | Quaternary or disabled text color (reads `--c-color-text-4`). |
| `c-bg-0` | `background-color` | Base white surface background (reads `--c-color-bg-white`). |
| `c-bg-1` | `background-color` | Level-1 surface background (reads `--c-color-bg-1`). |
| `c-bg-2` | `background-color` | Level-2 surface background (reads `--c-color-bg-2`). |
| `c-fill-1` | `background-color` | Level-1 fill background (reads `--c-color-fill-1`). |
| `c-fill-2` | `background-color` | Level-2 fill background (reads `--c-color-fill-2`). |
| `c-fill-3` | `background-color` | Level-3 fill background (reads `--c-color-fill-3`). |
| `c-fill-4` | `background-color` | Level-4 fill background (reads `--c-color-fill-4`). |
| `c-color-border-1` | `border-color` | Level-1 border color (reads `--c-color-border-1`). |
| `c-color-border-2` | `border-color` | Level-2 border color (reads `--c-color-border-2`). |
| `c-color-border-3` | `border-color` | Level-3 border color (reads `--c-color-border-3`). |
| `c-color-border-4` | `border-color` | Level-4 border color (reads `--c-color-border-4`). |

### Typography and Elevation Utilities

Choose the HTML heading level based on the semantic structure of your content, and pair it with typography and elevation classes for visual presentation:

| Class | Scope | Description |
| --- | --- | --- |
| `c-text-subtitle-1-semibold` | Typography | Semibold subtitle typography style. |
| `c-text-body-2-regular` | Typography | Regular body copy typography style. |
| `c-elevation--2` | `box-shadow` | Level-2 shadow for a raised surface (`c-elevation--0` through `c-elevation--24` are available). |
