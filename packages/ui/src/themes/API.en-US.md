## Built-in Presets & Dynamic Seed Generation {#themes-presets}

Import `Themes` and `fromSeed` from `@cedar-design/ui-react` or `@cedar-design/ui-react/themes`:

| Entry | Light / Input | Dark / Output |
| --- | --- | --- |
| Default teal preset | `Themes.default.light` | `Themes.default.dark` |
| OKLCH seed generator | `Themes.fromSeed({ primary, mode, radius, density, ... })` | `StyleVars` (pass directly to `<ThemeProvider theme={...} />`) |

```tsx
import { Themes } from "@cedar-design/ui-react/themes";
import { ThemeProvider } from "@cedar-design/ui-react/theme-provider";
import { Button } from "@cedar-design/ui-react/button";

const indigoTheme = Themes.fromSeed({
  primary: "#4f46e5",
  mode: "light",
  radius: "lg",
  density: "default",
});

export function SeededBrandPreview() {
  return (
    <ThemeProvider theme={indigoTheme}>
      <Button status="primary">Seeded Brand Action</Button>
    </ThemeProvider>
  );
}
```

`theme` accepts `'light'`, `'dark'`, or a `StyleVars` map from `Themes` / `fromSeed`; omit `theme` to inherit from an outer `ThemeProvider`. Explicit `theme` boundaries re-evaluate loaded component token aliases, while `styleVars` layers local custom properties on top (inner keys win, and `null` clears local overrides at that boundary). Declarative menus, dialogs, and popups automatically inherit their owning `ThemeProvider` via React Context whether portalled to `document.body`, a custom `popupContainer`, or rendered inline.

## Corner Radius and Shape Hierarchy {#themes-radius}

Cedar separates control corner geometry into three orthogonal layers so brand themes and local component shapes compose cleanly:

| Layer | Control | Design intent & when to use |
| --- | --- | --- |
| Theme default radius | `--c-sys-radius-sm / md / lg / pill` (or `Themes.fromSeed({ radius })`) and `--c-button-border-radius`, `--c-tag-border-radius`, `--c-search-field-border-radius` | Defines the default corner baseline for an application or scoped `ThemeProvider`. Adjust tokens in a theme preset or `styleVars` to shift an entire surface between sharp and rounded aesthetics. |
| Local geometric intent | Component `shape` prop (`'default' \| 'rounded' \| 'pill' \| 'circle'` on `Button`; `'default' \| 'rounded' \| 'pill'` on `ButtonGroup`, `Tag`, `Search`, and `Switch`) | `'default'` follows the active theme radius token; pass `shape="pill"`, `shape="circle"`, or `shape="rounded"` for local pill actions, circular icon buttons, or rectangular overrides inside a pill-default theme. |
| Visual surface hierarchy | Component `variant` prop (`default`, `standard`, `outline`, `tonal`, `text`, etc.) | Controls fill, border, and foreground emphasis only, never outer corner roundness, and composes freely with any `shape`. |

## Token Layers and Override Boundaries {#themes-layers}

| Layer | Example | Responsibility & boundary |
| --- | --- | --- |
| Palette & semantic roles | `--c-primary-1…10`, `--c-sys-color-content-primary`, `--c-sys-color-accent` | Brand ramps, text/surface roles, and shared interactive selection accent |
| Shared component archetypes | `--c-sys-popup-border-radius`, `--c-sys-popup-shadow`, `--c-sys-option-border-radius`, `--c-sys-control-border-radius`, `--c-sys-surface-card-border-radius` | **Single-line global overrides** across all popups, dropdown options, cards, and shared internal presentation sub-panels |
| Public component tokens | `--c-button-border-radius`, `--c-dialog-background-color`, `--c-field-border-radius` | Targeted customization for a single component or form field shell |
| Internal implementation tokens | `--c-internal-*` (and camelCase `cInternal*`) | **Never override**: reserved for internal state registers, parent–child layout math, and JS runtime measurements; blocked at compile time by `StyleVars` (`never`) |

See [Design Tokens and CSS Variables](doc:guide/design-tokens) for the full System catalog, and the `CSS Variables` section at the bottom of each component page for public per-component variables.

## API {#themes-api}

### Themes.fromSeed(seed, options?)

Derives 10-step perceptual OKLCH ramps, status palettes, surface contrast tiers, corner scales, elevation shadows, and control density from a concise seed object:

| Field | Description | Type | Default |
| --- | --- | --- | --- |
| `primary` | Primary brand seed color (Hex, RGB, OKLCH, or valid CSS color) | `string` | `'#00bebe'` |
| `accent` | Interactive selection accent seed (defaults to `primary`) | `string` | — |
| `surface` / `content` | Custom neutral surface and foreground base colors | `string` | — |
| `info` / `success` / `warning` / `danger` | Semantic status color seeds | `string` | — |
| `mode` | Color scheme mode | `'light' \| 'dark'` | `'light'` |
| `radius` | Corner radius preset or per-step map | `'none' \| 'sharp' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'pill' \| { sm?, md?, lg?, pill? }` | `'md'` |
| `shadow` | Popup shadow preset or three-step map | `'none' \| 'flat' \| 'crisp' \| 'soft' \| 'brutal' \| { sm?, md?, lg? }` | — |
| `density` | Five-step control height density preset | `'compact' \| 'default' \| 'comfortable'` | `'default'` |
| `backdropBlur` | Popup backdrop blur preset | `'none' \| 'sm' \| 'md' \| 'lg' \| string` | `'none'` |
| `fontFamily` | Scoped font family (`--c-sys-font-family`) | `string` | — |

### ThemeProvider Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `theme` | Light/dark mode (`'light' \| 'dark'`) or preset variable map; inherits when omitted | `ThemeProviderTheme` | — |
| `styleVars` | CSS variables layered on this boundary; `null` clears local overrides | `StyleVars \| null` | `{}` |
| `tag` | Wrapper HTML element tag name | `string` | `'div'` |
| `children` | Scoped React content | `ReactNode` | — |

### ThemeProvider Static Methods

| Method | Signature | Description |
| --- | --- | --- |
| `setPropsDefaults` | `(next: ThemeProviderDefaults) => void` | Sets global default props for `ThemeProvider`; `styleVars` accepts a pure factory `() => StyleVars`. |

## Types

```ts
import {
  Themes,
  fromSeed,
  ThemeProvider,
  type ThemeSeed,
  type FromSeedOptions,
  type ThemeRadiusPreset,
  type ThemeShadowPreset,
  type ThemeDensityPreset,
  type ThemeBlurPreset,
  type StyleVarName,
  type StyleVars,
  type ThemeProviderMode,
  type ThemeProviderTheme,
  type ThemeProviderProps,
} from "@cedar-design/ui-react";
```

## CSS Variables

| Variable | Description |
| --- | --- |
| `--c-primary-1` … `--c-primary-10` | Primary 10-step ramp (mapped to `--c-brand-*` by default) |
| `--c-brand-1` … `--c-brand-10` | Brand 10-step ramp |
| `--c-success-*` / `--c-danger-*` / `--c-warning-*` / `--c-info-*` | Semantic status 10-step ramps |
| `--c-gray-1` … `--c-gray-10` | Neutral 10-step ramp |
| `--c-sys-color-content-primary` … `--c-sys-color-content-decorative` | Text and icon foreground roles (`c-content-*` utilities) |
| `--c-sys-color-surface-page` … `--c-sys-color-surface-overlay` | Page and elevated container surface roles (`c-surface-*` utilities) |
| `--c-sys-color-fill-subtle` … `--c-sys-color-fill-strong` | Neutral fill roles (`c-fill-*` utilities) |
| `--c-sys-color-border-subtle` … `--c-sys-color-border-strong` | Border and divider roles (`c-border-*` utilities) |
| `--c-color-scheme` | Active color scheme marker (`light` / `dark`) |

See [Palette](doc:guide/style/palette) for complete color ramps and [Color utilities](doc:guide/style/color) for semantic utility classes.
