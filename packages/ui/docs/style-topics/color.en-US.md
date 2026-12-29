Semantic color utility classes always carry a library prefix: `c-*` in Cedar and `mp-*` in Maple (backed by `--c-*` and `--mp-*` CSS variables). See [Palette](doc:guide/style/palette) for 10-step color ramps and [Design Tokens and CSS Variables](doc:guide/design-tokens) for the full System role catalog.

- **Clear division of roles**: Apply utility classes (`c-content-primary`, `c-surface-raised`) in application JSX; override CSS variables (`--c-sys-color-content-primary`) in custom stylesheets or `<ThemeProvider styleVars={...}>`.
- **Automatic dark mode**: Switching `:root[cedar-theme="dark"]` or nesting `<ThemeProvider theme="dark">` updates every semantic utility class automatically with zero dark-mode class branching.
- **Pair border colors with border width**: `c-border-*` sets `border-color` only; pair it with a border width and style (`border: 1px solid` or `c-border c-border-solid`).

## Semantic Color Utility Reference

### Foreground Text & Icons (Content)

| Class | CSS variable | Intended use |
| --- | --- | --- |
| `c-content-primary` | `var(--c-sys-color-content-primary)` | Headings, primary copy, and primary icons |
| `c-content-secondary` | `var(--c-sys-color-content-secondary)` | Secondary labels, captions, and helper copy |
| `c-content-tertiary` | `var(--c-sys-color-content-tertiary)` | Placeholders and low-emphasis metadata |
| `c-content-decorative` | `var(--c-sys-color-content-decorative)` | Non-text decorative graphics and dividers |
| `c-content-disabled` | `var(--c-sys-color-content-disabled)` | Disabled text and icons |
| `c-content-on-dark` | `var(--c-sys-color-content-on-dark)` | Light foreground on confirmed dark surfaces |
| `c-content-on-bright` | `var(--c-sys-color-content-on-bright)` | Dark foreground on confirmed bright surfaces (stays dark in dark mode) |

### Container & Canvas Backgrounds (Surface)

| Class | CSS variable | Intended use |
| --- | --- | --- |
| `c-surface-page` | `var(--c-sys-color-surface-page)` | Root page canvas background |
| `c-surface-default` | `var(--c-sys-color-surface-default)` | Standard cards and content containers |
| `c-surface-raised` | `var(--c-sys-color-surface-raised)` | Raised panels and modal surfaces |
| `c-surface-elevated` | `var(--c-sys-color-surface-elevated)` | Nested raised panels and dark-mode depth tiers |
| `c-surface-overlay` | `var(--c-sys-color-surface-overlay)` | Floating dropdowns and Popover surfaces |
| `c-surface-muted` | `var(--c-sys-color-surface-muted)` | Subtle shaded blocks, headers, and secondary regions |
| `c-surface-disabled` | `var(--c-sys-color-surface-disabled)` | Disabled container surfaces |
| `c-bg-transparent` | `transparent` | Explicit transparent background |

### Neutral Fills & Semantic Borders (Fill & Border)

| Class | Property | CSS variable |
| --- | --- | --- |
| `c-fill-subtle` | `background-color` | `var(--c-sys-color-fill-subtle)` (light hover and soft chips) |
| `c-fill-default` | `background-color` | `var(--c-sys-color-fill-default)` (tracks and default neutral fills) |
| `c-fill-strong` | `background-color` | `var(--c-sys-color-fill-strong)` (high-emphasis neutral fills) |
| `c-border-subtle` | `border-color` | `var(--c-sys-color-border-subtle)` (subtle hairlines and inner splits) |
| `c-border-default` | `border-color` | `var(--c-sys-color-border-default)` (standard card and control borders) |
| `c-border-emphasis` | `border-color` | `var(--c-sys-color-border-emphasis)` (hovered or medium-emphasis borders) |
| `c-border-strong` | `border-color` | `var(--c-sys-color-border-strong)` (high-contrast borders) |

### Functional Status Foreground & Soft Tints (Status)

All five status families (`primary`, `success`, `warning`, `danger`, `info`) provide interactive foreground utilities and soft step-1 background utilities:

| Pattern (`{status}` in `primary \| success \| warning \| danger \| info`) | Property | Mapped token |
| --- | --- | --- |
| `c-{status}` | `color` | `var(--c-{status}-6)` |
| `c-{status}-hover` | `color` | `var(--c-{status}-5)` |
| `c-{status}-pressed` | `color` | `var(--c-{status}-7)` |
| `c-{status}-disabled` | `color` | `var(--c-{status}-3)` |
| `c-bg-{status}` | `background-color` | `var(--c-{status}-1)` |
