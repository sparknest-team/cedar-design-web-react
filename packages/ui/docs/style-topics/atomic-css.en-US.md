Cedar provides official **UnoCSS** and **Tailwind CSS** presets that map layout, numeric spacing (`1 = 1px`), border radius, font sizes, and responsive breakpoints to the `c-` prefix and `--c-*` theme CSS variables.

- **Choose one generator**: UnoCSS and Tailwind CSS generate identical class names (such as `c-flex`, `c-p-16`, `c-gap-8`, `c-bg-primary`). Enable one per app.
- **Automatic theme sync**: Dark mode and `ThemeProvider` updates only switch `--c-*` CSS variables; JSX class names stay unchanged.
- **Division with built-in semantic utilities**: Without UnoCSS or Tailwind, Cedar's foundation stylesheet already bundles built-in semantic utilities for text hierarchy, surface levels, fills, borders, typography, and elevation (such as `c-content-primary`, `c-surface-muted`, `c-elevation--2`); see [Style Utilities](doc:guide/style/utilities).

Daily class cheat sheet: [Common patterns](doc:guide/style/atomic-usage).

> The demos below render equivalent preview CSS (`var(--c-*)`) inside the documentation site; in real applications these layout and atomic classes are generated at build time by UnoCSS or Tailwind.

## UnoCSS (Recommended for Vite)

### 1. Install

```shell
pnpm add -D unocss @cedar-design/preset-unocss-react
```

### 2. Configure

Create `uno.config.ts` and register the Vite plugin in `vite.config.ts`:

```ts
// uno.config.ts
import { presetCedar } from "@cedar-design/preset-unocss-react";
import { defineConfig } from "unocss";

export default defineConfig({
  presets: [presetCedar()],
});
```

```ts
// vite.config.ts
import react from "@vitejs/plugin-react";
import UnoCSS from "unocss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), UnoCSS()],
});
```

Optional `presetCedar({ colors, fontSize, breakpoints })`; `false` disables a section.

### 3. Import Styles in App Entry

Ensure Cedar's theme variables are loaded and import UnoCSS's virtual stylesheet in `main.tsx`:

```tsx
// main.tsx
// 1. Load --c-* theme variables and built-in semantic utilities
//    (On-demand CedarResolver setups also load foundation variables automatically when rendering Cedar components)
import "@cedar-design/ui-react/style";
// 2. Load UnoCSS generated atomic utilities (enables c-flex, c-p-16, etc.)
import "virtual:uno.css";
```

---

## Tailwind CSS

### 1. Install

```shell
pnpm add -D tailwindcss @cedar-design/preset-tailwindcss-react
```

### 2. Configure & Import (Tailwind v3)

```js
// tailwind.config.js
import { presetCedar } from "@cedar-design/preset-tailwindcss-react";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  presets: [presetCedar()],
};
```

Add Tailwind directives to your global stylesheet (e.g. `src/style.css`) and import it alongside Cedar styles in `main.tsx`:

```css
/* src/style.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

```tsx
// main.tsx
import "@cedar-design/ui-react/style";
import "./style.css";
```

### 2. Configure & Import (Tailwind v4)

```js
// tailwind.config.js
import { presetCedar } from "@cedar-design/preset-tailwindcss-react";

export default {
  presets: [presetCedar({ tailwindVersion: 4 })],
};
```

```css
/* src/style.css */
@import "tailwindcss";
@config "../tailwind.config.js";
```

Import `@cedar-design/ui-react/style` and `./style.css` in `main.tsx`. In Tailwind v4, write `c:p-4`, `c:bg-primary`, and `c:sm:p-4`.

---

## Basic examples

### Starter

Configure **either** UnoCSS or Tailwind CSS — JSX class names remain identical:

```tsx
import { Button } from "@cedar-design/ui-react/button";
import "@cedar-design/ui-react/button/style";

export function StarterCard() {
  return (
    <div className="c-flex c-max-w-md c-flex-col c-gap-12 c-rounded-lg c-border c-border-solid c-border-gray-200 c-bg-body c-p-16">
      <h3 className="c-m-0 c-text-lg c-text-primary">First standalone card</h3>
      <p className="c-m-0 c-text-sm">Combine utility classes to lay out the example.</p>

      <div className="c-flex c-items-center c-justify-between c-gap-8 c-rounded-md c-bg-gray-100 c-p-12">
        <code>c-flex c-items-center c-gap-8</code>
        <span className="c-text-success">Success</span>
      </div>

      <Button className="c-rounded-md c-border-0 c-bg-primary c-px-16 c-py-8 c-text-white hover:c-opacity-80">
        Save
      </Button>
    </div>
  );
}
```

<demo src="atomic-starter"></demo>

### Overview

<demo src="atomic-overview"></demo>

## Colors, typography and spacing

See [Common patterns](doc:guide/style/atomic-usage) for all Flex, spacing, sizing, overflow, and radius classes. Utilities mapped to Cedar tokens are demonstrated below.

### Colors

Theme color keys use unprefixed semantic names while generated utilities carry the `c-` prefix:

| Theme key | CSS Variable | Background | Text | Border |
| --- | --- | --- | --- | --- |
| `body` | `--c-sys-color-surface-page` | `c-bg-body` | — | — |
| `primary` | `--c-sys-color-action-primary` | `c-bg-primary` | `c-text-primary` | `c-border-primary` |
| `info` | `--c-sys-color-status-info` | `c-bg-info` | `c-text-info` | `c-border-info` |
| `success` | `--c-sys-color-status-success` | `c-bg-success` | `c-text-success` | `c-border-success` |
| `warning` | `--c-sys-color-status-warning` | `c-bg-warning` | `c-text-warning` | `c-border-warning` |
| `danger` | `--c-sys-color-status-danger` | `c-bg-danger` | `c-text-danger` | `c-border-danger` |
| `disabled` | `--c-sys-color-surface-disabled` | `c-bg-disabled` | `c-text-disabled` | — |

Color classes only set the corresponding color property (`c-border-primary` sets `border-color`, so pair it with `c-border` or `c-border-2`), and UnoCSS / Tailwind only scan complete literal class names (avoid dynamic template strings like `c-bg-${status}`).

<demo src="atomic-colors"></demo>

### Font Size

| Step | CSS Variable | Class |
| --- | --- | --- |
| xs | `--c-font-size-xs` | `c-text-xs` |
| sm | `--c-font-size-sm` | `c-text-sm` |
| md | `--c-font-size-md` | `c-text-md` |
| lg | `--c-font-size-lg` | `c-text-lg` |

> Do not confuse atomic font-size utilities with built-in semantic text foreground utilities (`c-content-primary` ... `c-content-decorative`).

<demo src="atomic-font-size"></demo>

### Spacing

Numeric spacing and width/height utilities map directly to pixels (`1 = 1px`), such as `c-p-8` (`8px`), `c-mt-16` (`16px`), and `c-h-10` (`10px`):

| Category | Examples |
| --- | --- |
| margin | `c-m-16` `c-mt-16` `c-mx-8` `c-my-24` |
| padding | `c-p-16` `c-pt-16` `c-px-8` `c-py-24` |
| gap | `c-gap-8` `c-gap-x-16` `c-gap-y-24` |
| auto | `c-m-auto` `c-ml-auto` |
| width / height | `c-w-10` `c-h-10` `c-w-full` `c-h-auto` `c-w-1/2` |

<demo src="atomic-spacing"></demo>

## Responsive layout and composition

### Breakpoints

Breakpoint variant prefixes follow standard UnoCSS / Tailwind conventions without a `c-` prefix:

| Breakpoint | Minimum Width |
| --- | --- |
| `sm` | 768px |
| `md` | 992px |
| `lg` | 1200px |
| `xl` | 1920px |

<demo src="atomic-breakpoints"></demo>

### Combined

```tsx
<div className="c-bg-body c-text-md">
  <span className="c-text-primary">primary</span>
  <div className="c-bg-primary c-text-lg sm:c-bg-info md:c-bg-warning">responsive</div>
</div>
```

<demo src="atomic-combined"></demo>

## Optional configuration

```js
presetCedar({
  colors: true, // or false / partial key overrides
  fontSize: true, // false disables it; custom fontSize maps are accepted
  // Uno:
  breakpoints: true,
  // TW:
  // screens: true,
});
```

### Custom theme mapping

`colors` and `fontSize` may override part of the defaults; omitted keys retain default mappings:

```js
presetCedar({
  colors: {
    primary: "var(--app-color-brand)",
    danger: "var(--app-color-error)",
  },
  fontSize: {
    md: "15px",
  },
});
```

`false` disables the corresponding Cedar theme mapping. Generator-native utilities may still exist but are independent of Cedar variables.

---

## Notes & Cross-Platform Usage

- **Prefixed utilities**: All preset utilities carry the `c-` prefix (e.g. `c-flex`, `c-p-16`, `c-bg-primary`) without unprefixed aliases.
- **Single generator**: Choose either UnoCSS or Tailwind CSS; do not enable both generators in one app.
- **Maple (Mobile)**: Maple provides `@maple-design/preset-unocss-react` and `@maple-design/preset-tailwindcss-react` (prefix `mp-`). Because Tailwind's `prefix` is global and both presets share theme key names, load only the preset for the target app rather than merging Cedar and Maple presets in one generator instance.
