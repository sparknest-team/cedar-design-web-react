# Cedar React JSX auto-imports

[中文](README.md)

In a React project, install `@cedar-design/ui-react` and add  `@cedar-design/resolver-react` and `unplugin-auto-import@^21` as development dependencies. For local builds, install the UI and resolver tarballs.

## Bundler setup

Add the plugin to your existing React and CSS configuration.

**Vite** — add the plugin to your Vite config.

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import AutoImport from "unplugin-auto-import/vite";
import { CedarResolver } from "@cedar-design/resolver-react";

export default defineConfig({
  plugins: [react(), AutoImport({ resolvers: [CedarResolver()], dts: false })],
});
```

**Webpack 5** — add the plugin to your Webpack config.

```js
import AutoImport from "unplugin-auto-import/webpack";
import { CedarResolver } from "@cedar-design/resolver-react";

export default {
  plugins: [AutoImport({ resolvers: [CedarResolver()], dts: false })],
};
```

**Rsbuild** — register the Rspack plugin through Rsbuild.

```ts
import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import AutoImport from "unplugin-auto-import/rspack";
import { CedarResolver } from "@cedar-design/resolver-react";

export default defineConfig({
  plugins: [pluginReact()],
  tools: {
    rspack: { plugins: [AutoImport({ resolvers: [CedarResolver()], dts: false })] },
  },
});
```

## TypeScript and JSX

Enable the bundled declarations in a file covered by your tsconfig, such as `src/env.d.ts`.

```ts
/// <reference types="@cedar-design/resolver-react/globals" />
```

Use the component directly in a page.

```tsx
export default function Example() {
  return <CSelect placeholder="Select an option" />;
}
```

At build time, the resolver imports `CSelect` and its styles from the Select entry. Child components such as `COption` share those styles. Set `importStyle: false` in the resolver options if your project already loads the full stylesheet.

For icons, install `@cedar-design/icons-react` and add `/// <reference types="@cedar-design/resolver-react/icons" />` to the same declaration file. You can then use `<CIconSearch />` directly.
