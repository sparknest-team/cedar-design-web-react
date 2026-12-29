After importing `@cedar-design/ui-react/style`, use Cedar's built-in desktop typography utility classes to apply consistent heading scales, KPI numeric styles, font sizes, weights, text alignment, and line heights. Always choose semantic HTML elements (`<h1>`–`<h4>`, `<p>`) for document structure first, then apply typography classes for visual styling.

## Composite Type Scale Presets

Composite type scale classes bundle `font-family`, `font-size`, `font-weight`, and `line-height` for headings, subtitles, body copy, and tabular metrics:

| Class | Font family token | Font size token / default | Weight & line height |
| --- | --- | --- | --- |
| `c-text-heading-1-semibold` | `--c-font-regular` | `--c-font-size-heading-4` (`40px`) | `600` / `--c-line-height-default` |
| `c-text-heading-2-semibold` | `--c-font-regular` | `--c-font-size-heading-3` (`32px`) | `600` / `--c-line-height-default` |
| `c-text-heading-3-semibold` | `--c-font-regular` | `--c-font-size-heading-2` (`24px`) | `600` / `--c-line-height-default` |
| `c-text-heading-4-semibold` | `--c-font-regular` | `--c-font-size-heading-1` (`20px`) | `600` / `--c-line-height-default` |
| `c-text-subtitle-1-regular` / `c-text-subtitle-1-semibold` | `--c-font-regular` | `--c-font-size-subtitle-2` (`18px`) | `400` or `600` / `--c-line-height-default` |
| `c-text-subtitle-2-regular` / `c-text-subtitle-2-semibold` | `--c-font-regular` | `--c-font-size-subtitle-1` (`16px`) | `400` or `600` / `--c-line-height-default` |
| `c-text-body-1-regular` / `c-text-body-1-semibold` | `--c-font-regular` | `--c-font-size-body-2` | `400` or `600` / `--c-line-height-default` |
| `c-text-body-2-regular` / `c-text-body-2-semibold` | `--c-font-regular` | `--c-font-size-body-1` | `400` or `600` / `--c-line-height-default` |
| `c-text-number-1-bold` … `c-text-number-5-bold` | `--c-font-number-bold` | `40px / 32px / 24px / 20px / 18px` | `700` (metric display line heights) |
| `c-text-number-6-regular` / `c-text-number-6-bold` | `--c-font-number-*` | `--c-font-size-subtitle-1` (`16px`) | `400` or `700` |
| `c-text-number-7-regular` / `c-text-number-7-bold` | `--c-font-number-*` | `--c-font-size-body-2` | `400` or `700` |

## Individual Typography Utilities

Combine single-property utilities when you need granular overrides (projects using the UnoCSS or Tailwind preset can also use `c-text-xs / sm / md / lg`):

| Category | Classes | CSS property & token |
| --- | --- | --- |
| Text alignment | `c-text-left`, `c-text-center`, `c-text-right`, `c-text-justify` | `text-align: left / center / right / justify` |
| Font size | `font-size-body-1`, `font-size-body-2`, `font-size-subtitle-1`, `font-size-subtitle-2`, `font-size-heading-1…4`, `font-size-display-1…2` | `font-size: var(--c-font-size-*)` |
| Font family | `font-regular`, `font-number`, `font-number-bold`, `font-number-regular` | `font-family: var(--c-font-*)` |
| Font weight | `font-weight-thin` (`100`), `font-weight-x-light` (`200`), `font-weight-light` (`300`), `font-weight-regular` (`400`), `font-weight-medium` (`500`), `font-weight-semibold` (`600`), `font-weight-bold` (`700`), `font-weight-x-bold` (`800`), `font-weight-xx-bold` (`900`) | `font-weight: var(--c-font-weight-*)` |
| Line height | `line-height-1` | `line-height: var(--c-line-height-default)` (`1.5715`) |
