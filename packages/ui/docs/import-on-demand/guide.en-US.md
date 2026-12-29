This guide covers automatic on-demand JSX imports, manual subpath imports, full stylesheet loading, standalone SVG icons, imperative service APIs, TypeScript declarations, and the optional CSS reset. Start with [Installation and quick start](doc:guide/quickstart) if you have not installed the packages yet; for legacy Webpack 4 module resolution, see [Platforms and compatibility](doc:guide/platform).

## Automatic on-demand imports (recommended)

Cedar maintains `@cedar-design/resolver-react`. Paired with `unplugin-auto-import`, `C`-prefixed JSX components, standalone SVG icons, imperative services, and their component stylesheets are resolved automatically at build time without bundling unused components or icons.

```sh
pnpm add -D @cedar-design/resolver-react unplugin-auto-import
```

::: warning Do not use babel-plugin-import
Legacy AST path-rewriting plugins hardcode `lib/<component>` filesystem paths, bypassing `package.json` `"exports"` and breaking dual ESM/CJS type resolution. Always use `@cedar-design/resolver-react` or public subpath exports.
:::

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

With the resolver active, use prefixed components and services directly in JSX without local import boilerplate:

```tsx
export default function ConfirmAction() {
  return (
    <CSpace>
      <CButton status="primary" onClick={() => Message.success("Saved")}>
        Confirm
      </CButton>
      <CIcon size={20} color="var(--c-primary-6)">
        <CIconCheckCircleFill />
      </CIcon>
    </CSpace>
  );
}
```

At build time, the resolver emits equivalent public subpath and stylesheet imports:

```ts
import { Button as CButton } from "@cedar-design/ui-react/button";
import { Icon as CIcon } from "@cedar-design/ui-react/icon";
import { Space as CSpace } from "@cedar-design/ui-react/space";
import { Message } from "@cedar-design/ui-react/message";
import { IconCheckCircleFill as CIconCheckCircleFill } from "@cedar-design/icons-react/icon-check-circle-fill";
import "@cedar-design/ui-react/button/style";
import "@cedar-design/ui-react/icon/style";
import "@cedar-design/ui-react/space/style";
import "@cedar-design/ui-react/message/style";
```

### Rsbuild / Rspack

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

Published interactive modules include `"use client"` at the top of each entry, so they can be imported directly via public subpaths in Next.js App Router components (or paired with `unplugin-auto-import/webpack` inside `next.config.mjs`):

```tsx
"use client";

import { Button } from "@cedar-design/ui-react/button";
import "@cedar-design/ui-react/button/style";

export function SubmitAction() {
  return <Button status="primary">Submit</Button>;
}
```

### Use standalone SVG icons directly

Every icon in `@cedar-design/icons-react` is an independent, tree-shakable React component that inherits text color via `currentColor`:

```tsx
import {
  IconDelete,
  IconEdit,
  IconSearch,
  IconShareExternal,
} from "@cedar-design/icons-react";
import "@cedar-design/icons-react/style.css";

export function ToolbarIcons() {
  return (
    <div style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
      <IconEdit size={18} />
      <IconShareExternal size={18} />
      <IconDelete size={18} />
      <IconSearch size={18} />
    </div>
  );
}
```

Icon components directly accept `size`, `color`, `rotate`, and `spin` props; wrap them in `<Icon>` (`<CIcon>`) when you want shared container sizing and alignment rules.

### Imperative service APIs

The same `CedarResolver()` automatically resolves imperative services such as `Message`, `Dialog`, and `Notification` along with their stylesheets:

```ts
Message.success("Configuration updated");
Dialog.confirm({ title: "Archive item?", message: "Archived records remain accessible in history." });
Notification.info({ title: "Sync complete", content: "Inspected 12 cluster nodes." });
```

## Manual on-demand imports

Without an auto-import plugin, import components, individual icon subpaths, and component stylesheets directly through public `exports` subpaths for full tree-shaking:

```tsx
import { Button } from "@cedar-design/ui-react/button";
import { IconCheckCircleFill } from "@cedar-design/icons-react/icon-check-circle-fill";
import "@cedar-design/ui-react/button/style";
import "@cedar-design/icons-react/style.css";

export default function SaveButton() {
  return (
    <Button status="primary">
      <IconCheckCircleFill size={16} />
      Confirm
    </Button>
  );
}
```

## Full stylesheet and optional CSS reset

### Load the full stylesheet

For prototypes or applications loading styles once at the entry point, import `@cedar-design/ui-react/style` and disable per-component CSS injection in the resolver:

```ts
// main.tsx
import "@cedar-design/ui-react/style";
```

```ts
// vite.config.ts
CedarResolver({ importStyle: false });
```

### Optional global CSS reset (`reset.css`)

Component stylesheets are scoped under `.c-*` and never reset host page elements or override `body` typography or margins. Import the built-in normalize reset explicitly in your entry when desired:

```ts
import "@cedar-design/ui-react/reset.css";
```

## TypeScript configuration

`@cedar-design/resolver-react` ships prebuilt global JSX types for all prefixed components and icons. Reference them once in a file included by your `tsconfig.json` (such as `src/env.d.ts`) instead of generating local `auto-imports.d.ts` files:

```ts
// src/env.d.ts
/// <reference types="@cedar-design/resolver-react/globals" />
/// <reference types="@cedar-design/resolver-react/icons" />
```
