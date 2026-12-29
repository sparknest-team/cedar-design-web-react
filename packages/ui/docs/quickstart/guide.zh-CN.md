本页以已有的 React（18.3+ 或 19）项目为起点，先通过显式子路径导入运行第一个按钮组件。自动按需引入、图标与多构建工具的完整配置统一放在[按需引入](doc:guide/import-on-demand)。

## 1. 安装

确保项目已安装 `react` 与 `react-dom`（支持 **18.3.1+** 与 **19.x**），然后安装核心组件包与独立 SVG 图标包：

```sh
# pnpm
pnpm add @cedar-design/ui-react @cedar-design/icons-react

# npm
npm i @cedar-design/ui-react @cedar-design/icons-react

# yarn
yarn add @cedar-design/ui-react @cedar-design/icons-react
```

## 2. 使用第一个组件

在 `App.tsx` 中显式导入 `Button` 组件及其按需样式入口：

```tsx
import { Button } from "@cedar-design/ui-react/button";
import "@cedar-design/ui-react/button/style";

export default function App() {
  return <Button status="primary">确认</Button>;
}
```

组件样式入口会自动带入所需的 `--c-*` 主题基础变量，且不会篡改宿主页面的 `body` 字号与外边距。若项目需要统一的 `normalize` 浏览器默认样式重置，可在应用入口（如 `main.tsx`）按需引入：

```ts
import "@cedar-design/ui-react/reset.css";
```

## 3. 自动按需引入（可选）

如果希望在 JSX 中直接使用 `<CButton>`、`<CSelect>`、`<CIconSearch>` 而无需手写组件与 CSS 导入，可安装官方解析器：

```sh
pnpm add -D @cedar-design/resolver-react unplugin-auto-import
```

在 `vite.config.ts` 中挂载 `CedarResolver()`，并在 `src/env.d.ts` 中启用全局类型声明：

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

Rsbuild、Webpack 5、Rollup 与 Next.js 的完整接入方式请查阅[按需引入](doc:guide/import-on-demand)。
