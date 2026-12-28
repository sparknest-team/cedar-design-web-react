This guide covers standard on-demand component, icon, and stylesheet imports across mainstream modern bundlers (Vite, Rsbuild, Rspack, Webpack 5, Rollup, and Next.js). For legacy Webpack 4 module-resolution settings, see **Platforms and compatibility**.

## Automatic on-demand imports (recommended)

Install `@cedar-design/resolver-react` with `unplugin-auto-import`. Only the component subpaths and CSS actually used in your JSX are bundled.

```sh
pnpm add -D @cedar-design/resolver-react unplugin-auto-import
```

> **Do not use `babel-plugin-import`**: Legacy AST path-rewriting plugins hardcode `lib/<component>` filesystem paths, bypassing `package.json` `"exports"` and breaking dual ESM/CJS type resolution. Always use the official Resolver or public subpath exports.

### Vite

```ts
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import AutoImport from "unplugin-auto-import/vite";
import { CedarResolver } from "@cedar-design/resolver-react";

export default defineConfig({
  plugins: [
    react(),
    AutoImport({
      resolvers: [CedarResolver()],
      dts: false,
    }),
  ],
});
```

### Rsbuild

```ts
// rsbuild.config.ts
import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import AutoImport from "unplugin-auto-import/rspack";
import { CedarResolver } from "@cedar-design/resolver-react";

export default defineConfig({
  plugins: [pluginReact()],
  tools: {
    rspack: {
      plugins: [
        AutoImport({
          resolvers: [CedarResolver()],
          dts: false,
        }),
      ],
    },
  },
});
```

### Rspack CLI

```ts
// rspack.config.mjs
import AutoImport from "unplugin-auto-import/rspack";
import { CedarResolver } from "@cedar-design/resolver-react";

export default {
  plugins: [
    AutoImport({
      resolvers: [CedarResolver()],
      dts: false,
    }),
  ],
};
```

### Webpack 5

```js
// webpack.config.mjs
import AutoImport from "unplugin-auto-import/webpack";
import { CedarResolver } from "@cedar-design/resolver-react";

export default {
  plugins: [
    AutoImport({
      resolvers: [CedarResolver()],
      dts: false,
    }),
  ],
};
```

### Rollup / Rolldown

```js
// rollup.config.mjs
import AutoImport from "unplugin-auto-import/rollup";
import { CedarResolver } from "@cedar-design/resolver-react";

export default {
  plugins: [
    AutoImport({
      resolvers: [CedarResolver()],
      dts: false,
    }),
  ],
};
```

### Next.js (App Router)

Published interactive modules include the `"use client"` directive at the top of each entry, so they can be imported directly via public subpaths in Next.js Client Components (or paired with `unplugin-auto-import/webpack` inside `next.config.mjs`):

```tsx
"use client";

import { Button } from "@cedar-design/ui-react/button";
import "@cedar-design/ui-react/button/style";

export function SubmitAction() {
  return <Button status="primary">Submit</Button>;
}
```

## Manual subpath imports

Without an auto-import plugin, import components, standalone SVG icons, and component stylesheets directly through public `exports` subpaths with full tree-shaking:

```tsx
import { Button } from "@cedar-design/ui-react/button";
import { IconCheckCircleFill } from "@cedar-design/icons-react";
import "@cedar-design/ui-react/button/style";
import "@cedar-design/icons-react/style.css";

export default function SaveButton() {
  return (
    <Button status="primary">
      <IconCheckCircleFill />
      Confirm
    </Button>
  );
}
```

## Full stylesheet and optional CSS reset

- **Disable per-component CSS injection**: If your entry already loads `import "@cedar-design/ui-react/style"`, pass `CedarResolver({ importStyle: false })` to skip per-component CSS imports.
- **Optional CSS reset**: Component stylesheets do not override host `body` typography or margins. Import `"@cedar-design/ui-react/reset.css"` explicitly in your app entry when you want a baseline normalize stylesheet.

## TypeScript setup

Add the bundled global reference to `src/env.d.ts` (included by your `tsconfig.json`) to typecheck auto-imported JSX components without generating local `auto-imports.d.ts` files:

```ts
/// <reference types="@cedar-design/resolver-react/globals" />
```
