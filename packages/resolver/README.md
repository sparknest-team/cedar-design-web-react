# Cedar React JSX 自动导入

[English](README.en-US.md)

在现有 React 项目安装 `@cedar-design/ui-react`，并将 `@cedar-design/resolver-react` 和 `unplugin-auto-import@^21` 加入开发依赖。本地消费时可分别安装 UI 包和 Resolver 包的 tarball。

## 构建配置

在已有配置中选用对应的一种。项目原有的 React JSX 转换和 CSS 处理照常配置。

**Vite** · 在 `vite.config.ts` 中加入插件：

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import AutoImport from "unplugin-auto-import/vite";
import { CedarResolver } from "@cedar-design/resolver-react";

export default defineConfig({
  plugins: [react(), AutoImport({ resolvers: [CedarResolver()], dts: false })],
});
```

**Webpack 5** · 在 `webpack.config.mjs` 的 `plugins` 中加入：

```js
import AutoImport from "unplugin-auto-import/webpack";
import { CedarResolver } from "@cedar-design/resolver-react";

export default {
  plugins: [AutoImport({ resolvers: [CedarResolver()], dts: false })],
};
```

**Rsbuild** · 通过 `tools.rspack.plugins` 接入：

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

## TypeScript 与页面用法

在项目已纳入 tsconfig 的 `src/env.d.ts` 里启用随包提供的声明：

```ts
/// <reference types="@cedar-design/resolver-react/globals" />
```

现在页面可以直接写：

```tsx
export default function Example() {
  return <CSelect placeholder="请选择" />;
}
```

构建时，`CSelect` 从 Select 的公开入口按需导入，同时加载该组件的样式。`COption` 等子组件共享所属组件的样式。已有全量样式的项目可以设置 `CedarResolver({ importStyle: false })`。

图标使用独立的 `@cedar-design/icons-react` 包。安装后，可在同一声明文件追加 `/// <reference types="@cedar-design/resolver-react/icons" />`，并在 JSX 中直接使用 `<CIconSearch />`。
