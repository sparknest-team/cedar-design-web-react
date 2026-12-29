Cedar exposes color scales as `--c-*` CSS variables (isomorphic with `--mp-*` on Maple).
In application views, prefer semantic utilities from [Color Utilities](doc:guide/style/color) (such as `c-content-primary` and `c-fill-subtle`); reference palette step tokens directly only when fine-grained steps or theme overrides are required. For token hierarchy details, see [Design Tokens and CSS Variables](doc:guide/design-tokens).

Dark mode automatically inverts palette steps under `:root[cedar-theme=dark]` or `<ThemeProvider>`.

### Functional Scales (1-10)

Palette tokens resolve to complete CSS color values and can be used directly or mixed via `color-mix()`:

```css
color: var(--c-primary-6);
background: color-mix(in srgb, var(--c-primary-6) 12%, transparent);
```

```tsx
<div style={{ background: "var(--c-primary-6)", color: "#fff" }}>primary-6</div>
<div style={{ background: "var(--c-success-6)", color: "#fff" }}>success-6</div>
```

Customizing the brand seed:

```tsx
import Themes from "@cedar-design/ui-react/themes";
import { ThemeProvider } from "@cedar-design/ui-react/theme-provider";

const brandVars = Themes.fromSeed({ primary: "#00bebe" });

<ThemeProvider styleVars={brandVars}>{children}</ThemeProvider>
```

`--c-primary-*` aliases `--c-brand-*`; overriding brand steps or passing `Themes.fromSeed` updates primary accents coherently across light and dark modes. See [Theme Customization](doc:themes) for details.

## Basic examples

### Colors

<demo src="palette-colors"></demo>
