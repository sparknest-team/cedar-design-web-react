## Install the library

Ensure `react` and `react-dom` (**18.3.1+** or **19.x**) are installed, then add the UI and icon packages from npm:

```sh
pnpm add @cedar-design/ui-react @cedar-design/icons-react
```

Or with `npm` / `yarn`:

```sh
npm install @cedar-design/ui-react @cedar-design/icons-react
# or
yarn add @cedar-design/ui-react @cedar-design/icons-react
```

## Quick setup (automatic on-demand imports)

Install the official resolver with `unplugin-auto-import` so used components and their CSS are imported automatically at build time (see **Import on demand** for all bundlers):

```sh
pnpm add -D @cedar-design/resolver-react unplugin-auto-import
```

**Vite** (`vite.config.ts`):

```ts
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

**Rsbuild** (`rsbuild.config.ts`):

```ts
import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import AutoImport from "unplugin-auto-import/rspack";
import { CedarResolver } from "@cedar-design/resolver-react";

export default defineConfig({
  plugins: [pluginReact()],
  tools: {
    rspack: {
      plugins: [AutoImport({ resolvers: [CedarResolver()], dts: false })],
    },
  },
});
```

## TypeScript declarations

Reference the bundled global declarations in a file included by your `tsconfig.json`, such as `src/env.d.ts`:

```ts
/// <reference types="@cedar-design/resolver-react/globals" />
```

You can now use prefixed components directly in JSX:
