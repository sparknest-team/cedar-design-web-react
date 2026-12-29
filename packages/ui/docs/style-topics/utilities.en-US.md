Cedar and Maple share a unified utility convention: **all class names carry the library prefix** (`c-` on Cedar, `mp-` on Maple) and consume `--c-*` / `--mp-*` CSS variables, with no unprefixed aliases.

Utilities are organized in two layers depending on whether your app uses an atomic CSS generator:

| Layer | Package / Entry | Included Capabilities | When to Use |
| --- | --- | --- | --- |
| **Built-in Semantic Utilities** | `@cedar-design/ui-react/style` (also loaded automatically by on-demand `CedarResolver` component styles) | Semantic text foregrounds (`c-content-*`), container surfaces (`c-surface-*`), neutral fills (`c-fill-*`), semantic borders (`c-border-*`), typography scales, elevation (`c-elevation--*`), plus `--c-*` theme variables | Apps without UnoCSS / Tailwind, or alongside an atomic CSS generator |
| **UnoCSS / Tailwind Preset** | `@cedar-design/preset-unocss-react` or `@cedar-design/preset-tailwindcss-react` | Full layout (`c-flex` / `c-grid`), numeric spacing and sizing (`c-p-16`, `1 = 1px`), border radius, font sizes, and breakpoints | Apps needing a full atomic layout system (see [Atomic CSS](doc:guide/style/atomic-css)) |

Palette step variables (`--c-red-1...10`, etc.) are documented in [Palette](doc:guide/style/palette) and are excluded from the default utility bundle; spacing, sizing, and truncation classes are generated on demand at build time by the UnoCSS / Tailwind preset.

## Corner Radius and Component Shape Boundaries

- **Custom layout containers**: Use atomic radius utilities or System radius tokens (`--c-sys-radius-sm / md / lg / pill`).
- **Interactive component defaults**: Driven by theme presets and public component radius tokens (`--c-button-border-radius`, `--c-tag-border-radius`, `--c-search-field-border-radius`); see [Theme Customization](doc:themes) and [Design Tokens](doc:guide/design-tokens).
- **Per-instance geometry**: Pass the component `shape` prop (`'default' | 'rounded' | 'pill' | 'circle'`) for bidirectional local overrides rather than forcing utility classes onto component internals; `variant` controls visual surface hierarchy only.

## Basic examples

### Overview

<demo src="utilities-overview"></demo>

### Sub-guides

| Page | Summary |
| --- | --- |
| [Color](doc:guide/style/color) | Built-in semantic text, fill, border, and surface hierarchy utilities |
| [Atomic CSS](doc:guide/style/atomic-css) | Three-step UnoCSS / Tailwind CSS installation, setup, and entry imports |
| [Common patterns](doc:guide/style/atomic-usage) | Daily atomic class quick reference for Flex, spacing, sizing, overflow, and radius |
| [Elevation](doc:guide/style/elevation) | Material elevation shadows `c-elevation--0` ... `c-elevation--24` |
| [Typography](doc:guide/style/typography) | Desktop built-in typography scale utilities |
