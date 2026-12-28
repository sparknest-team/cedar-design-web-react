## Layers and Setup Choices

Cedar provides two styling layers depending on whether your app uses an atomic CSS generator:

| Layer | Package / Entry | Scope | When to Use |
| --- | --- | --- | --- |
| **UnoCSS / Tailwind Preset** | `@cedar-design/preset-unocss-react` or `@cedar-design/preset-tailwindcss-react` | Full layout (`c-flex` / `c-grid`), numeric spacing & sizing (`c-p-16`, `1 = 1px`), border radius, font sizes, breakpoints, and theme action/status colors | Apps needing a full atomic layout system (choose one generator) |
| **Built-in Semantic Utilities** | `@cedar-design/ui-react/style` (also loaded automatically by on-demand component styles) | Semantic text foregrounds (`c-content-*`), container surfaces (`c-surface-*`), neutral fills (`c-fill-*`), semantic borders (`c-border-*`), typography scales, elevation (`c-elevation--*`), plus `--c-*` theme variables | Apps without UnoCSS / Tailwind, or as the theme variable entry alongside an atomic generator |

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

### 3. Import Styles in App Entry

Ensure Cedar's theme variables are loaded and import UnoCSS's virtual stylesheet in `main.tsx`:

```ts
// main.tsx
// 1. Load --c-* theme variables and built-in semantic utilities (also loaded automatically when rendering on-demand Cedar components):
import "@cedar-design/ui-react/style";

// 2. Load UnoCSS generated atomic utilities (enables c-flex, c-p-16, etc.)
import "virtual:uno.css";
```

## Tailwind CSS

### 1. Install

```shell
pnpm add -D tailwindcss @cedar-design/preset-tailwindcss-react
```

### 2. Configure & Import (Tailwind v3 / v4)

```js
// tailwind.config.js (Tailwind v3)
import { presetCedar } from "@cedar-design/preset-tailwindcss-react";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  presets: [presetCedar()],
};
```

Add `@tailwind base; @tailwind components; @tailwind utilities;` to your global stylesheet `src/style.css` (for Tailwind v4, pass `presetCedar({ tailwindVersion: 4 })`, write `@import 'tailwindcss'; @config '../tailwind.config.js';` in `src/style.css`, and use `c:p-4`), then import in `main.tsx`:

```ts
// main.tsx
import "@cedar-design/ui-react/style";
import "./style.css";
```

## Notes & Cross-Platform Usage

- **Static class scanning**: Do not dynamically interpolate class names like `c-bg-${status}`; UnoCSS and Tailwind only extract complete literal class strings.
- **Single generator**: Use either UnoCSS or Tailwind CSS per app, never both together.
- **Maple (Mobile)**: Maple React provides `@maple-design/preset-unocss-react` and `@maple-design/preset-tailwindcss-react` (prefix `mp-`). Load only the preset for the target app rather than merging Cedar and Maple presets in one generator instance.
