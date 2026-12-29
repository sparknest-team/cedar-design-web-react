Start from an existing React (**18.3+** or **19**) project and render your first button with explicit subpath imports. See [Import on demand](doc:guide/import-on-demand) for automatic JSX imports, icon resolution, and bundler configurations.

## 1. Install

Ensure `react` and `react-dom` (**18.3.1+** or **19.x**) are installed, then install the core UI package and standalone SVG icon package:

```sh
# pnpm
pnpm add @cedar-design/ui-react @cedar-design/icons-react

# npm
npm i @cedar-design/ui-react @cedar-design/icons-react

# yarn
yarn add @cedar-design/ui-react @cedar-design/icons-react
```

## 2. Render your first component

Import `Button` and its on-demand stylesheet in `App.tsx`:

```tsx
import { Button } from "@cedar-design/ui-react/button";
import "@cedar-design/ui-react/button/style";

export default function App() {
  return <Button status="primary">Confirm</Button>;
}
```

Each component style entry automatically includes the required `--c-*` foundation tokens without overriding your host page's `body` font or margin. If your project wants a baseline `normalize` reset, import it once in your application entry (`main.tsx`):

```ts
import "@cedar-design/ui-react/reset.css";
```

## 3. Automatic on-demand imports (optional)

To use `<CButton>`, `<CSelect>`, and `<CIconSearch>` directly in JSX without manual component or CSS imports, add the official resolver:

```sh
pnpm add -D @cedar-design/resolver-react unplugin-auto-import
```

Register `CedarResolver()` in `vite.config.ts` and reference the bundled global TypeScript declarations in `src/env.d.ts`:

```ts
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import AutoImport from "unplugin-auto-import/vite";
import { CedarResolver } from "@cedar-design/resolver-react";

export default defineConfig({
  plugins: [
    react(),
    AutoImport({ resolvers: [CedarResolver()], dts: false }),
  ],
});
```

```ts
// src/env.d.ts
/// <reference types="@cedar-design/resolver-react/globals" />
/// <reference types="@cedar-design/resolver-react/icons" />
```

See [Import on demand](doc:guide/import-on-demand) for Rsbuild, Webpack 5, Rollup, and Next.js setup.
