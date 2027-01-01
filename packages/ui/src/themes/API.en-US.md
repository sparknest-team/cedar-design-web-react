## Application usage {#themes-presets}

### 1. Built-in presets and light/dark switching

Import `Themes` and `fromSeed` from `@cedar-design/ui-react` or `@cedar-design/ui-react/themes`:

| Theme family / Entry | Light / Input | Dark / Output | Visual style |
| --- | --- | --- | --- |
| Default | `Themes.default.light` (or `theme="light"`) | `Themes.default.dark` (or `theme="dark"`) | Teal primary actions and balanced neutral hierarchy |
| Firefly | `Themes.firefly.light` | `Themes.firefly.dark` | Yellow-green primary buttons (`#EAFF68`), violet interactive accents, dark-blue copy, and capsule buttons |
| OKLCH seed generator | `Themes.fromSeed({ primary, accent, mode, radius, ... })` | `StyleVars` (pass directly to `<ThemeProvider theme={...} />`) | Derives 10-step OKLCH ramps and accessible auto-contrast button ink from any brand color |

When using the default teal palette, pass `<ThemeProvider theme={isDark ? "dark" : "light"}>` or `theme={Themes.default[mode]}` directly—you do not need `Themes.fromSeed({ mode })`.

#### Firefly color roles and component APIs

| Purpose | Component usage | Brand role |
| --- | --- | --- |
| Yellow solid primary action | `status="primary" variant="default"` | `primary` |
| Neutral secondary action | `status="secondary"` | `secondary` |
| Violet auxiliary solid action | `status="tertiary" variant="default"` | `tertiary` (Firefly dual-color extension) |
| Violet text action | `status="tertiary" variant="text"` | `text` |
| Neutral text action | `status="default" variant="text"` | `text_secondary` |
| Yellow text on dark surfaces | `status="primary" variant="text"` | `text_bg` |

### 2. Generate brand themes with Themes.fromSeed

Separate **theme customization** from **theme switching**: `Themes.fromSeed(...)` performs **theme customization** (deriving static CSS custom property maps `StyleVars` once at module initialization), while `<ThemeProvider theme={customBrand[mode]}>` performs **runtime theme switching** (an O(1) object reference switch with zero runtime CSS-in-JS computation). Pre-generate `light` and `dark` maps at module scope so mode switching matches built-in presets:

```tsx
import { useState } from "react";
import { Themes } from "@cedar-design/ui-react/themes";
import { ThemeProvider } from "@cedar-design/ui-react/theme-provider";
import { Button } from "@cedar-design/ui-react/button";

const customBrand = {
  light: Themes.fromSeed({ primary: "#6366f1", mode: "light", radius: "lg" }),
  dark: Themes.fromSeed({ primary: "#6366f1", mode: "dark", radius: "lg" }),
};

export function SeededBrandApp() {
  const [mode] = useState<"light" | "dark">("light");
  return (
    <ThemeProvider theme={customBrand[mode]}>
      <div className="app-page">
        <Button status="primary">Seeded Brand Action</Button>
      </div>
    </ThemeProvider>
  );
}
```

### 3. Page surfaces and layered variable overrides

Pair component themes with application page surfaces on the root container inside `ThemeProvider`, and layer fine-grained overrides through `styleVars`:

```css
.app-page {
  color: var(--c-sys-color-content-primary);
  background-color: var(--c-sys-color-surface-page);
  color-scheme: var(--c-color-scheme);
}
```

`theme` accepts `'light'`, `'dark'`, or a `StyleVars` map from `Themes` / `fromSeed`; omit `theme` to inherit from an outer `ThemeProvider`. Explicit `theme` boundaries re-evaluate loaded component token aliases, while `styleVars` layers local custom properties on top (inner keys win, and `null` clears local overrides at that boundary). Declarative menus, dialogs, and popups automatically inherit their owning `ThemeProvider` via React Context whether portalled to `document.body`, a custom `popupContainer`, or rendered inline.

## Corner Radius and Shape Hierarchy {#themes-radius}

Cedar separates control corner geometry into three orthogonal layers so brand themes and local component shapes compose cleanly:

| Layer | Control | Design intent & when to use |
| --- | --- | --- |
| Theme default radius | `--c-sys-radius-sm / md / lg / pill` (or `Themes.fromSeed({ radius })`) and `--c-button-border-radius`, `--c-tag-border-radius`, `--c-search-field-border-radius` | Defines the default corner baseline for an application or scoped `ThemeProvider` (for example `Themes.firefly` capsule buttons). Adjust tokens in a theme preset or `styleVars` to shift an entire surface between sharp and rounded aesthetics. |
| Local geometric intent | Component `shape` prop (`'default' \| 'rounded' \| 'pill' \| 'circle'` on `Button`; `'default' \| 'rounded' \| 'pill'` on `ButtonGroup`, `Tag`, `Search`, and `Switch`) | `'default'` follows the active theme radius token; pass `shape="pill"`, `shape="circle"`, or `shape="rounded"` for local pill actions, circular icon buttons, or rectangular overrides inside a pill-default theme. |
| Visual surface hierarchy | Component `variant` prop (`default`, `standard`, `outline`, `tonal`, `text`, etc.) | Controls fill, border, and foreground emphasis only, never outer corner roundness, and composes freely with any `shape`. |

## Token Layers and Override Boundaries {#themes-layers}

| Layer | Example | Responsibility & boundary |
| --- | --- | --- |
| Foundation ramps | `--c-primary-1…10`, `--c-brand-1…10`, `--c-gray-1…10` | Standard CSS color values (`#hex`, `rgb()`, `oklch()`) forming base color and neutral scales; prefer deriving them via `Themes` or `fromSeed` |
| System roles & shared archetypes | `--c-sys-color-content-primary`, `--c-sys-color-accent`, `--c-sys-popup-border-radius`, `--c-sys-option-border-radius`, `--c-sys-control-border-radius` | **Single-line global overrides** across text/surface roles, interactive selection accents, popups, dropdown options, cards, and shared internal sub-panels |
| Public Component tokens | `--c-button-border-radius`, `--c-dialog-background-color`, `--c-field-border-radius` | Targeted customization for a single component or form field shell |
| Internal implementation tokens | `--c-internal-*` (and camelCase `cInternal*`) | **Never override**: reserved for internal state registers, parent–child layout math, and JS runtime measurements; blocked at compile time by `StyleVars` (`never`) |

See [Design Tokens and CSS Variables](doc:guide/design-tokens) for the full System catalog, and the `CSS Variables` section at the bottom of each component page for public per-component variables.

## API {#themes-api}

### Themes.fromSeed(seed, options?)

Derives 10-step perceptual OKLCH color ramps, surface contrast tiers, corner scales, elevation shadows, backdrop blur, and control density from a concise seed object, returning a `StyleVars` map ready for `<ThemeProvider theme={...} />`:

| Field | Description | Type | Default |
| --- | --- | --- | --- |
| `primary` | Primary brand seed driving primary actions, `--c-primary-1…10` / `--c-brand-1…10` ramps, and auto-contrast solid button ink (accepts standard CSS `#hex`, `rgb()` / `rgba()`, `hsl()` / `hsla()`, or `oklch()`; translucent inputs are normalized to opaque ramp steps) | `string` | `'#00bebe'` |
| `accent` | Cross-component interactive accent seed for checkboxes, radios, switches, sliders, focus rings, selected options, and active dates (defaults to `primary` when omitted) | `string` | Follows `primary` |
| `mode` | Color scheme mode (automatically inferred as `'dark'` when omitted and a low-luminance `surface` `< 0.22` is supplied) | `'light' \| 'dark'` | `'light'` |
| `surface` | Base page canvas color (`--c-sys-color-surface-page`), automatically deriving hue-tinted 10-step neutral ramps and dark-mode elevated container surfaces | `string` | Light `'#ffffff'` / dark `'#17171a'` |
| `content` | Base primary ink color (`--c-sys-color-content-primary`), deriving text alpha hierarchy plus neutral fill and border ramps; automatically adapts to a hue-matched high-contrast readable ink if a shared dark/light `content` seed lacks contrast against `surface` | `string` | Light `'#1d2129'` / dark `'#f2f3f5'` |
| `info` | Informational status color seed (derives `--c-info-1…10`, `--c-blue-1…10`, and accessible foreground/on-solid ink) | `string` | `'#3491fa'` |
| `success` | Success status color seed (derives `--c-success-1…10` and accessible foreground/on-solid ink) | `string` | `'#00b42a'` |
| `warning` | Warning status color seed (derives `--c-warning-1…10` and accessible foreground/on-solid ink) | `string` | `'#ff7d00'` |
| `danger` | Danger/error status color seed (derives `--c-danger-1…10` and accessible foreground/on-solid ink) | `string` | `'#f53f3f'` |
| `radius` | Global corner radius preset or four-step custom map (retains system baseline `sm: 2px, md: 4px, lg: 8px, pill: 999px` when omitted) | `'none' \| 'sharp' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'pill' \| { sm?: string; md?: string; lg?: string; pill?: string }` | — |
| `borderWidth` | Shared control and popup border thickness (`--c-sys-border-width`, requires explicit CSS units such as `'1.5px'`) | `string` | — (system `'1px'`) |
| `shadow` | Popup and card elevation shadow preset or three-step custom map (`--c-sys-shadow-sm / md / lg`) | `'none' \| 'flat' \| 'crisp' \| 'soft' \| 'brutal' \| { sm?: string; md?: string; lg?: string }` | — |
| `backdropBlur` | Popup frosted-glass blur preset or custom filter length (e.g. `'12px'` or `'blur(12px)'`; non-zero blur automatically switches `raised` and `overlay` surfaces to translucent fills) | `'none' \| 'sm' \| 'md' \| 'lg' \| (string & {})` | — |
| `density` | Five-step control height density preset or per-size map (`--c-sys-control-height-xs…xl`) | `'compact' \| 'default' \| 'comfortable' \| Partial<Record<'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl', string>>` | — |
| `fontFamily` | Scoped font family (`--c-sys-font-family`) | `string` | — |
| `recipe` | Fine-grained soft fill `color-mix` ratios and interactive state opacities | `ThemeSeed['recipe']` | See table below |
| `options.prefix` | Output CSS variable prefix in the optional second `options` argument (also selects desktop `'c'` vs mobile `'mp'` default control heights) | `'c' \| 'mp' \| (string & {})` | `'c'` |

#### radius preset reference

`--c-sys-radius-sm` styles dropdown options, compact tags, checkboxes, and calendar cells; `--c-sys-radius-md` drives buttons, input/select controls (`--c-sys-control-border-radius`), dropdown/Popover panels (`--c-sys-popup-border-radius`), and cards; `--c-sys-radius-lg` styles large dialogs and drawers; `--c-sys-radius-pill` styles switches, badges, and explicit pill shapes:

| Preset | `--c-sys-radius-sm` | `--c-sys-radius-md` | `--c-sys-radius-lg` | `--c-sys-radius-pill` | Visual character & linked behavior |
| --- | --- | --- | --- | --- | --- |
| Omitted (system default) | `2px` | `4px` | `8px` | `999px` | Standard library corner baseline |
| `'none'` | `0px` | `0px` | `0px` | `0px` | Crisp zero-radius rectangular geometry (including pill tokens) |
| `'sharp'` | `0px` | `2px` | `4px` | `999px` | Minimal micro-chamfered enterprise style |
| `'sm'` | `2px` | `4px` | `6px` | `999px` | Compact, restrained corners |
| `'md'` | `4px` | `8px` | `12px` | `999px` | Balanced modern corners |
| `'lg'` | `8px` | `14px` | `20px` | `999px` | **Generously rounded card/control style** (upgrades buttons, fields, popups, and cards to `14px`) |
| `'xl'` | `12px` | `20px` | `28px` | `999px` | Extra-rounded soft surfaces |
| `'pill'` | `12px` | `24px` | `32px` | `999px` | **Capsule control style**: also binds `--c-sys-control-border-radius` to `var(--c-sys-radius-pill)` so buttons and single-line fields become full capsules at every height while popups and cards remain `24px` rounded panels |

#### shadow, backdropBlur, and density preset reference

| Field | Preset value | Mapped tokens & behavior |
| --- | --- | --- |
| `shadow` | `'none'` / `'flat'` | Sets `--c-sys-shadow-sm / md / lg` to `'none'` (flat elevation relying on borders) |
| `shadow` | `'crisp'` | Tight, well-defined elevation shadows (`0.10` base alpha in light mode, `0.36` in dark mode) |
| `shadow` | `'soft'` | Diffused ambient elevation shadows (`0.08` base alpha in light mode, `0.42` in dark mode) |
| `shadow` | `'brutal'` | Neo-brutalist zero-blur hard offset shadows (`2px` / `4px` / `6px` solid offsets using primary ink in light mode and `rgba(0, 0, 0, 0.85)` in dark mode) |
| `backdropBlur` | `'none'` | Sets `--c-sys-backdrop-filter-popup: none` and keeps floating surfaces opaque |
| `backdropBlur` | `'sm'` / `'md'` / `'lg'` | Maps to `'blur(8px)'` / `'blur(14px)'` / `'blur(24px)'` and switches `raised` / `overlay` surfaces to translucent frosted fills (`0.86 / 0.82` in light mode, `0.80 / 0.76` in dark mode) |
| `density` | `'compact'` | Sets `--c-sys-control-height-xs…xl` on desktop `'c'` to `24px / 28px / 32px / 36px / 40px` (mobile `'mp'`: `38px / 42px / 46px / 50px / 54px`) |
| `density` | `'default'` | Sets `--c-sys-control-height-xs…xl` on desktop `'c'` to `28px / 32px / 36px / 40px / 44px` (mobile `'mp'`: `44px / 48px / 52px / 56px / 60px`) |
| `density` | `'comfortable'` | Sets `--c-sys-control-height-xs…xl` on desktop `'c'` to `32px / 36px / 40px / 44px / 50px` (mobile `'mp'`: `48px / 52px / 56px / 60px / 66px`) |

#### recipe color-mix and state opacity fields (ThemeSeed['recipe'])

| Sub-field | Target token | Description | Default |
| --- | --- | --- | --- |
| `tonalMix` | `--c-sys-recipe-tonal-mix` | Status foreground mix percentage for `tonal` soft fills | Light `'12%'` / dark `'18%'` |
| `standardBgMix` | `--c-sys-recipe-standard-background-mix` | Status background mix percentage for `standard` tinted-outline variants | Light `'8%'` / dark `'14%'` |
| `standardBorderMix` | `--c-sys-recipe-standard-border-mix` | Status border mix percentage for `standard` tinted-outline variants | Light `'30%'` / dark `'38%'` |
| `hoverOpacity` | `--c-sys-state-opacity-hover` | Hover state opacity for solid controls | — (system default) |
| `activeOpacity` | `--c-sys-state-opacity-active` | Active/pressed state opacity for solid controls | — (system default) |
| `plainHoverOpacity` | `--c-sys-state-plain-opacity-hover` | Hover state opacity for plain/text controls | — (system default) |
| `plainActiveOpacity` | `--c-sys-state-plain-opacity-active` | Active/pressed state opacity for plain/text controls | — (system default) |

### ThemeProvider Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `theme` | Light/dark mode (`'light' \| 'dark'`) or preset variable map; inherits when omitted | `'light' \| 'dark' \| StyleVars` | — |
| `styleVars` | CSS variables layered on this boundary; `null` clears local overrides | `StyleVars \| null` | `{}` |
| `tag` | Wrapper HTML element tag name | `string` | `'div'` |
| `children` | Scoped React content | `ReactNode` | — |

### ThemeProvider Static Methods

| Method | Signature | Description |
| --- | --- | --- |
| `setPropsDefaults` | `(next: Omit<ThemeProviderProps, 'styleVars'> & { styleVars?: StyleVars \| null \| (() => StyleVars \| null) }) => void` | Sets global default props for `ThemeProvider`; `styleVars` accepts a pure factory `() => StyleVars \| null`. |

## Types

```ts
import {
  Themes,
  fromSeed,
  ThemeProvider,
  type ThemeSeed,
  type StyleVars,
  type ThemeProviderProps,
  type ThemeProviderInstance,
} from "@cedar-design/ui-react";
```

Use standard TypeScript indexed access types for finer-grained fields, such as `ThemeProviderProps["theme"]`, `ThemeSeed["radius"]`, `NonNullable<ThemeSeed["recipe"]>`, and `Parameters<typeof Themes.fromSeed>[1]`.

## CSS Variables

| Variable | Description |
| --- | --- |
| `--c-primary-1` … `--c-primary-10` | Primary 10-step ramp (mapped to `--c-brand-*` by default) |
| `--c-brand-1` … `--c-brand-10` | Brand 10-step ramp |
| `--c-success-*` / `--c-danger-*` / `--c-warning-*` / `--c-info-*` / `--c-link-*` | Semantic 10-step ramps |
| `--c-gray-1` … `--c-gray-10` | Neutral 10-step ramp |
| `--c-sys-color-content-primary` … `--c-sys-color-content-decorative` | Text and icon foreground roles (`c-content-*` utilities) |
| `--c-sys-color-surface-page` … `--c-sys-color-surface-overlay` | Page and elevated container surface roles (`c-surface-*` utilities) |
| `--c-sys-color-fill-subtle` … `--c-sys-color-fill-strong` | Neutral fill roles (`c-fill-*` utilities) |
| `--c-sys-color-border-subtle` … `--c-sys-color-border-strong` | Border and divider roles (`c-border-*` utilities) |
| `--c-color-scheme` | Active color scheme marker (`light` / `dark`) |

See [Palette](doc:guide/style/palette) for complete color ramps and [Color utilities](doc:guide/style/color) for semantic utility classes.
