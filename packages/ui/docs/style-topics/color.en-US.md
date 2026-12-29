Built-in semantic color utilities carry the `c-*` prefix (`mp-*` on Maple) and map 1:1 to `--c-sys-color-*` tokens without requiring UnoCSS or Tailwind. For full palette scales, see [Palette](doc:guide/style/palette).

- **Loaded automatically with base styles**: Bundled automatically when importing `@cedar-design/ui-react/style` or loading any component stylesheet on demand through `CedarResolver`.
- **Division of responsibility**: Write semantic class names (`c-content-primary`) directly in JSX; use CSS variables (`--c-sys-color-content-primary`) when customizing themes or authoring custom components.
- Click any Class or CSS Variable in the tables below to copy it; no unprefixed aliases are provided.

### Class naming rules

| Class | CSS Variable |
| --- | --- |
| `c-content-primary` ... `c-content-decorative` | `var(--c-sys-color-content-primary)` ... `var(--c-sys-color-content-decorative)` |
| `c-surface-muted` ... `c-fill-strong` | `var(--c-sys-color-surface-muted)` ... `var(--c-sys-color-fill-strong)` |
| `c-border-subtle` ... `c-border-strong` | `var(--c-sys-color-border-subtle)` ... `var(--c-sys-color-border-strong)` |
| `c-surface-default` / `c-surface-page` / `c-surface-raised` | `var(--c-sys-color-surface-default)` / `var(--c-sys-color-surface-page)` / `var(--c-sys-color-surface-raised)` |

## Basic examples

### Fill

<demo src="color-fill"></demo>

## Applying colors

### Border

<demo src="color-border"></demo>

### Text

<demo src="color-text"></demo>

### Background

<demo src="color-background"></demo>
