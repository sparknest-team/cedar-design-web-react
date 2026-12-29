Cedar and the mobile library Maple share identical utility semantics and naming structure. **Every utility class carries a library prefix** (`c-` in Cedar, `mp-` in Maple) paired with `--c-*` and `--mp-*` CSS variables to prevent collisions across platforms or third-party stylesheets. Unprefixed aliases are intentionally omitted.

| Dimension | Cedar (Desktop) | Maple (Mobile) |
| --- | --- | --- |
| Class prefix | `c-content-primary`, `c-mt-16` | `mp-content-primary`, `mp-mt-16` |
| Delivery | Built-in semantic utilities + UnoCSS / Tailwind preset | Standalone utilities + UnoCSS / Tailwind preset |
| CSS variables | `--c-*` | `--mp-*` |
| Dark mode & theming | Token values switch automatically; class names stay unchanged | Same |
| Atomic presets | `@cedar-design/preset-unocss-react` / `@cedar-design/preset-tailwindcss-react` | `@maple-design/preset-unocss-react` / `@maple-design/preset-tailwindcss-react` |

### Import

Import `@cedar-design/ui-react/style` in your application entry (or load any component stylesheet `@cedar-design/ui-react/<component>/style` on demand) to include `--c-*` theme variables alongside built-in semantic color, typography, and elevation utility classes:

```ts
import "@cedar-design/ui-react/style";
```

Ten-step raw color ramps (`--c-red-1…10`, `--c-primary-1…10`, etc.) are documented in [Palette](doc:guide/style/palette) rather than emitted as static utility classes; layout, numeric spacing, sizing, and truncation utilities are generated on demand at build time by the UnoCSS or Tailwind CSS preset.

### Sub-guides

| Guide | Coverage |
| --- | --- |
| [Color utilities](doc:guide/style/color) | Foreground text, neutral fills, container surfaces, semantic borders, and status color classes |
| [Common patterns](doc:guide/style/atomic-usage) | Daily `c-*` recipes for Flex, spacing, sizing, truncation, and corner radii |
| [Elevation](doc:guide/style/elevation) | `c-elevation--0` … `c-elevation--24` Material-style shadow scale |
| [Typography](doc:guide/style/typography) | Desktop type scale presets, font sizes, font families, weights, alignment, and line height |
| [Atomic CSS Setup](doc:guide/style/atomic-css) | Setup and theme configuration for `@cedar-design/preset-unocss-react` and `@cedar-design/preset-tailwindcss-react` |

## Corner Radius and Component Shape Boundaries

- **Custom layout containers**: Use atomic radius utilities (`c-rounded-md`) or System radius tokens (`--c-sys-radius-sm / md / lg / pill`).
- **Interactive component defaults**: Driven uniformly by theme presets and public component radius tokens (`--c-button-border-radius`, `--c-tag-border-radius`, `--c-search-field-border-radius`); see [Theming](doc:themes) and [Design Tokens and CSS Variables](doc:guide/design-tokens).
- **Per-instance geometry**: Pass the component `shape` prop (`'default' | 'rounded' | 'pill' | 'circle'`) for bidirectional local overrides rather than forcing utility classes onto component internals; `variant` controls visual surface hierarchy only.
