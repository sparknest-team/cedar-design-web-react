## Stylesheet Entry

Import `@cedar-design/ui-react/style` or `@cedar-design/ui-react/style.css` in your application entry to load component styles, theme variables, and built-in utility classes. When importing an individual component on demand, you can import that component's own stylesheet entry instead. The utility classes below rely on the full stylesheet and read from the active theme variables; use `ThemeProvider` to scope light mode, dark mode, or variable overrides to a specific region.

### Color and Theme Utilities

| Class | CSS Property | Description |
| --- | --- | --- |
| `c-content-primary` | `color` | Primary text color (reads `--c-sys-color-content-primary`). |
| `c-content-secondary` | `color` | Secondary text color (reads `--c-sys-color-content-secondary`). |
| `c-content-tertiary` | `color` | Tertiary text color (reads `--c-sys-color-content-tertiary`). |
| `c-content-decorative` | `color` | Quaternary or disabled text color (reads `--c-sys-color-content-decorative`). |
| `c-surface-default` | `background-color` | Base white surface background (reads `--c-sys-color-surface-default`). |
| `c-surface-page` | `background-color` | Level-1 surface background (reads `--c-sys-color-surface-page`). |
| `c-surface-raised` | `background-color` | Level-2 surface background (reads `--c-sys-color-surface-default`). |
| `c-surface-muted` | `background-color` | Level-1 fill background (reads `--c-sys-color-surface-muted`). |
| `c-fill-subtle` | `background-color` | Level-2 fill background (reads `--c-sys-color-fill-subtle`). |
| `c-fill-default` | `background-color` | Level-3 fill background (reads `--c-sys-color-fill-default`). |
| `c-fill-strong` | `background-color` | Level-4 fill background (reads `--c-sys-color-fill-strong`). |
| `c-border-subtle` | `border-color` | Level-1 border color (reads `--c-sys-color-border-subtle`). |
| `c-border-default` | `border-color` | Level-2 border color (reads `--c-sys-color-border-default`). |
| `c-border-emphasis` | `border-color` | Level-3 border color (reads `--c-sys-color-border-emphasis`). |
| `c-border-strong` | `border-color` | Level-4 border color (reads `--c-sys-color-border-strong`). |

### Typography and Elevation Utilities

Choose the HTML heading level based on the semantic structure of your content, and pair it with typography and elevation classes for visual presentation:

| Class | Scope | Description |
| --- | --- | --- |
| `c-text-subtitle-1-semibold` | Typography | Semibold subtitle typography style. |
| `c-text-body-2-regular` | Typography | Regular body copy typography style. |
| `c-elevation--2` | `box-shadow` | Level-2 shadow for a raised surface (`c-elevation--0` through `c-elevation--24` are available). |
