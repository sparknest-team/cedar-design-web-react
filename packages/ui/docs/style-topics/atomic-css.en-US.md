## Responsibilities and Integration Options

Cedar provides two complementary layers of utility styling depending on whether your build pipeline uses an atomic CSS engine:

| Layer | Package / Entry | Scope | When to use |
| --- | --- | --- | --- |
| **Built-in semantic utilities `c-*`** | `@cedar-design/ui-react/style` (foundation tokens also load automatically with per-component styles) | Foreground text (`c-content-*`), container surfaces (`c-surface-*`), neutral fills (`c-fill-*`), semantic borders (`c-border-*`), desktop type scale, and elevation shadows (`c-elevation--*`) | Use directly without UnoCSS/Tailwind, and load as the `--c-*` token foundation in atomic CSS apps |
| **UnoCSS / Tailwind Preset** | `@cedar-design/preset-unocss-react` or `@cedar-design/preset-tailwindcss-react` | Full `c-`-prefixed atomic system: Flex/Grid layout, pixel-exact spacing & sizing (`1 = 1px`), archetype corner radii, font sizes, breakpoints, and theme colors | Projects composing layouts directly in JSX with `c-flex`, `c-p-16`, `c-rounded-card`, `md:c-grid-cols-3`, etc. |

Presets run at **build time** rather than runtime: once configured, dark-mode toggles and nested `<ThemeProvider>` scopes update the underlying `--c-*` CSS variables automatically without changing class names. For daily layout recipes, see [Common patterns](doc:guide/style/atomic-usage).

## Starter Card Example

Choose **either** UnoCSS or Tailwind CSS v3—the `c-*` JSX class names are identical across both engines:

```tsx
import { Button } from "@cedar-design/ui-react/button";

export function StarterAtomicCard() {
  return (
    <div className="c-flex c-max-w-md c-flex-col c-gap-12 c-rounded-card c-border c-border-solid c-border-border c-bg-surface c-p-16">
      <h3 className="c-m-0 c-text-lg c-text-primary">First Atomic Card</h3>
      <p className="c-m-0 c-text-sm c-text-content-secondary">
        Compose c-prefixed atomic classes for layout and semantic surfaces that adapt to light and dark themes.
      </p>
      <div className="c-flex c-items-center c-justify-between c-gap-8 c-rounded-md c-bg-surface-muted c-p-12">
        <code>c-flex c-items-center c-gap-8</code>
        <span className="c-text-success">Success</span>
      </div>
      <div>
        <Button status="primary">Save Configuration</Button>
      </div>
    </div>
  );
}
```

## Cedar Theme Scales Mapped by the Presets

### 1. Semantic Color Theme Keys

Theme color keys use unprefixed semantic names while generated utilities carry the `c-` prefix (`c:` under Tailwind v4):

| Theme key | CSS variable | Background | Text | Border color |
| --- | --- | --- | --- | --- |
| `body` | `--c-sys-color-surface-page` | `c-bg-body` | — | — |
| `surface` | `--c-sys-color-surface-default` | `c-bg-surface` | — | — |
| `surface-raised` | `--c-sys-color-surface-raised` | `c-bg-surface-raised` | — | — |
| `surface-muted` | `--c-sys-color-surface-muted` | `c-bg-surface-muted` | — | — |
| `content` | `--c-sys-color-content-primary` | — | `c-text-content` | — |
| `content-secondary` | `--c-sys-color-content-secondary` | — | `c-text-content-secondary` | — |
| `border` | `--c-sys-color-border-default` | — | — | `c-border-border` |
| `primary` | `--c-sys-color-action-primary` | `c-bg-primary` | `c-text-primary` | `c-border-primary` |
| `accent` | `--c-sys-color-accent` | `c-bg-accent` | `c-text-accent` | `c-border-accent` |
| `info` | `--c-sys-color-status-info` | `c-bg-info` | `c-text-info` | `c-border-info` |
| `success` | `--c-sys-color-status-success` | `c-bg-success` | `c-text-success` | `c-border-success` |
| `warning` | `--c-sys-color-status-warning` | `c-bg-warning` | `c-text-warning` | `c-border-warning` |
| `danger` | `--c-sys-color-status-danger` | `c-bg-danger` | `c-text-danger` | `c-border-danger` |
| `disabled` | `--c-sys-color-surface-disabled` | `c-bg-disabled` | `c-text-disabled` | — |

::: warning Avoid dynamic string interpolation
UnoCSS and Tailwind extract utilities statically from source files. Never construct class names dynamically such as `` `c-bg-${status}` ``; map status values to complete static strings instead (`const toneMap = { success: "c-text-success", danger: "c-text-danger" }`).
:::

### 2. Font Size, Pixel Spacing (`1 = 1px`), Corner Radius & Breakpoints

- **Font size**: `c-text-xs` (`var(--c-font-size-xs)`), `c-text-sm` (`var(--c-font-size-sm)`), `c-text-md` (`var(--c-font-size-md)`), `c-text-lg` (`var(--c-font-size-lg)`).
- **Spacing & sizing (`0..200`, `1 = 1px`)**: Numbers map directly to pixels with no `rem` mental math—`c-p-16` = `16px`, `c-px-12` = `12px`, `c-mt-24` = `24px`, `c-gap-8` = `8px`, `c-h-32` = `32px`—alongside fractional and auto classes (`c-w-full`, `c-w-1/2`, `c-mx-auto`).
- **Corner radii**: Includes `c-rounded-sm / md / lg / pill` (`--c-sys-radius-*`) plus shared archetype radii `c-rounded-control` (`--c-sys-control-border-radius`), `c-rounded-popup` (`--c-sys-popup-border-radius`), and `c-rounded-card` (`--c-sys-surface-card-border-radius`).
- **Responsive breakpoints**: Breakpoint variant prefixes remain **unprefixed**: `sm: 768px`, `md: 992px`, `lg: 1200px`, `xl: 1920px` (e.g., `sm:c-grid-cols-2 lg:c-grid-cols-4`).

## UnoCSS Setup (Recommended for Vite)

```sh
pnpm add -D unocss @cedar-design/preset-unocss-react
```

```ts
// uno.config.ts
import { presetCedar } from "@cedar-design/preset-unocss-react";
import { defineConfig } from "unocss";

export default defineConfig({
  presets: [presetCedar()],
});
```

Register `UnoCSS()` in `vite.config.ts`, and load Cedar's theme variables before `virtual:uno.css` in `src/main.tsx`:

```ts
// vite.config.ts
import react from "@vitejs/plugin-react";
import UnoCSS from "unocss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), UnoCSS()],
});
```

```ts
// src/main.tsx
import "@cedar-design/ui-react/style";
import "virtual:uno.css";
```

*(Note: The UnoCSS preset blocklists uncalibrated `c-shadow-*` utilities so elevation stays unified on `c-elevation--0…24`.)*

## Tailwind CSS Setup (v3 & v4)

```sh
pnpm add -D tailwindcss @cedar-design/preset-tailwindcss-react
```

### Tailwind CSS v3 (`c-*` prefix)

```js
// tailwind.config.js
import { presetCedar } from "@cedar-design/preset-tailwindcss-react";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  presets: [presetCedar()],
};
```

Add `@tailwind base; @tailwind components; @tailwind utilities;` to `src/style.css`, and import both `@cedar-design/ui-react/style` and `./style.css` in `main.tsx`.

### Tailwind CSS v4 (`tailwindVersion: 4` → `c:*` prefix)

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

Tailwind v4 treats `prefix: "c"` as a variant prefix, so utilities are written `c:p-16`, `c:bg-primary`, and `c:md:grid-cols-3`.

## Optional Overrides & Maple Coexistence

- **Selective overrides**: `presetCedar({ colors, fontSize, breakpoints })` (`screens` in Tailwind) accepts `false` to disable a section or partial maps (such as `colors: { primary: "var(--app-brand)" }`) while preserving remaining defaults.
- **Maple mobile counterpart**: Mobile React apps use `@maple-design/preset-unocss-react` or `@maple-design/preset-tailwindcss-react` (`mp-*`). Because both presets define matching semantic theme keys (`primary`, `surface`, etc.) and Tailwind's `prefix` is global, load only the target platform's preset per generator configuration.
