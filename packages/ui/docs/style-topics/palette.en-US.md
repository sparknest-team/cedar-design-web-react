Cedar exposes its color ramps as standard CSS color custom properties (W3C DTCG 2025.10) under the `--c-*` prefix (mirroring `--mp-*` in Maple). For everyday UI surfaces, prefer semantic [Color utilities](doc:guide/style/color) or `--c-sys-color-*` tokens (see [Design Tokens and CSS Variables](doc:guide/design-tokens)); reach for palette ramp tokens directly when building data visualizations, custom badges, or brand theme foundations.

## Ten-Step Functional and Hue Ramps (1–10)

Every ramp spans steps `1` (lightest tint in light mode) through `10` (deepest shade in light mode, automatically inverted in `:root[cedar-theme="dark"]` or `<ThemeProvider theme="dark">`). Each variable holds a complete CSS color value—use it directly or blend translucent tints with `color-mix()`:

```css
.status-chip {
  color: var(--c-primary-6);
  border: 1px solid color-mix(in srgb, var(--c-primary-6) 32%, transparent);
  background: color-mix(in srgb, var(--c-primary-6) 12%, transparent);
}
```

| Ramp category | Token range | Default step-6 value (Light) | Purpose |
| --- | --- | --- | --- |
| Brand & primary | `--c-brand-1…10` / `--c-primary-1…10` | `#00bebe` | `--c-primary-*` aliases `--c-brand-*` by default |
| Success | `--c-success-1…10` | `#00b42a` (`--c-green-*`) | Completed, healthy, and positive states |
| Warning | `--c-warning-1…10` | `#ff7d00` (`--c-orange-*`) | Caution, pending review, and degraded states |
| Danger | `--c-danger-1…10` | `#f53f3f` (`--c-red-*`) | Validation errors, critical alerts, and destructive actions |
| Info & link | `--c-info-1…10` / `--c-link-1…10` | `#165dff` (`--c-arcoblue-*`) | Informational notices and hyperlink states |
| Neutral gray | `--c-gray-1…10` | `#f7f8fa` … `#1d2129` | Underlying neutral scale for surfaces, borders, and text |
| Extended hues | `--c-red-*`, `--c-orangered-*`, `--c-orange-*`, `--c-gold-*`, `--c-yellow-*`, `--c-lime-*`, `--c-green-*`, `--c-cyan-*`, `--c-blue-*`, `--c-arcoblue-*`, `--c-purple-*`, `--c-pinkpurple-*`, `--c-magenta-*` | Steps `1…10` per hue | Categorical tags, charts, and multi-series indicators |

## Customizing the Brand Palette

Because `--c-primary-1…10` maps to `--c-brand-1…10`, you can either generate a complete perceptual OKLCH light/dark ramp from a single seed color via `Themes.fromSeed({ primary })` (see [Theming](doc:themes)) or override individual `--c-brand-*` steps on `<ThemeProvider styleVars={...}>`:

```tsx
import { Themes } from "@cedar-design/ui-react/themes";
import { ThemeProvider } from "@cedar-design/ui-react/theme-provider";

const customBrand = Themes.fromSeed({ primary: "#2563eb", mode: "light" });

export function BrandSection({ children }: { children: React.ReactNode }) {
  return <ThemeProvider theme={customBrand}>{children}</ThemeProvider>;
}
```
