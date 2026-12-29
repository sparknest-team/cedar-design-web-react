本页集中说明自动按需、手动子路径与全量样式引入，以及独立 SVG 图标、命令式函数 API、TypeScript 全局声明与全局重置样式的配置。尚未安装组件库时，请先阅读[安装与快速开始](doc:guide/quickstart)；存量 Webpack 4 工程的模块解析配置见[平台选择与兼容性](doc:guide/platform)。

## 自动按需引入（推荐）

Cedar 官方维护 `@cedar-design/resolver-react`。配合 `unplugin-auto-import`，JSX 中使用到的带 `C` 前缀组件、独立 SVG 图标、命令式服务及对应组件样式会在编译时自动按需引入，不会打包未使用的组件或图标全集。

```sh
pnpm add -D @cedar-design/resolver-react unplugin-auto-import
```

::: warning 请勿使用 babel-plugin-import
早期路径改写插件通过硬拼接 `lib/<component>` 物理目录工作，会绕过 `package.json` 的标准 `"exports"` 导出表并破坏 ESM / CJS 双格式类型解析。请统一使用 `@cedar-design/resolver-react` 或公开子路径导入。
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

配置完成后，无需手写导入语句即可直接在 JSX 中使用：

```tsx
export default function ConfirmAction() {
  return (
    <CSpace>
      <CButton status="primary" onClick={() => Message.success("保存成功")}>
        确认
      </CButton>
      <CIcon size={20} color="var(--c-primary-6)">
        <CIconCheckCircleFill />
      </CIcon>
    </CSpace>
  );
}
```

Resolver 会在编译期自动注入等价的公开子路径与样式导入：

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

### Next.js（App Router）

所有交互组件构建产物顶部均已内置 `"use client"` 指令，可在 Next.js App Router 组件中直接按公开子路径导入（或在 `next.config.mjs` 的 `webpack` 钩子中挂载 `unplugin-auto-import/webpack`）：

```tsx
"use client";

import { Button } from "@cedar-design/ui-react/button";
import "@cedar-design/ui-react/button/style";

export function SubmitAction() {
  return <Button status="primary">提交</Button>;
}
```

### 直接使用独立 SVG 图标

`@cedar-design/icons-react` 中的每个图标都是独立的 React 组件，通过 `currentColor` 继承文字颜色并原生支持 Tree-Shaking：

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

图标组件自身支持 `size`、`color`、`rotate`、`spin` 等属性；需要与按钮或文本容器统一图标容器样式时，也可配合 `<Icon>`（`<CIcon>`）包裹使用。

### 自动引入命令式函数 API

同一个 `CedarResolver()` 会自动解析 `Message`、`Dialog`、`Notification` 等命令式调用并注入对应样式：

```ts
Message.success("配置已更新");
Dialog.confirm({ title: "确认归档", message: "归档后可在历史记录中查看。" });
Notification.info({ title: "同步完成", content: "已完成 12 个节点巡检。" });
```

## 手动按需引入

不使用自动导入插件时，可通过包的标准 `exports` 子路径显式导入组件、图标子路径与对应样式，同样具备完整的按需打包与 Tree-Shaking 效果：

```tsx
import { Button } from "@cedar-design/ui-react/button";
import { IconCheckCircleFill } from "@cedar-design/icons-react/icon-check-circle-fill";
import "@cedar-design/ui-react/button/style";
import "@cedar-design/icons-react/style.css";

export default function SaveButton() {
  return (
    <Button status="primary">
      <IconCheckCircleFill size={16} />
      确认
    </Button>
  );
}
```

## 全量样式与全局重置

### 全量引入样式表

原型项目或已在应用入口统一管理样式的工程，可一次性导入全量样式表，并在 Resolver 中关闭单组件重复 CSS 注入：

```ts
// main.tsx
import "@cedar-design/ui-react/style";
```

```ts
// vite.config.ts
CedarResolver({ importStyle: false });
```

### 可选的全局重置（`reset.css`）

组件样式表严格隔离在 `.c-*` 作用域内，不会重置宿主页面元素，也不会篡改 `body` 字号或外边距。需要内置 `normalize` 基础重置时，可在应用入口显式引入：

```ts
import "@cedar-design/ui-react/reset.css";
```

## TypeScript 配置

启用 `CedarResolver()` 时，`@cedar-design/resolver-react` 已随包内置精确的 JSX 全局组件与图标类型声明。只需在 `tsconfig.json` `include` 覆盖的类型声明文件（如 `src/env.d.ts`）中加入三斜线引用，无需生成本地 `auto-imports.d.ts`：

```ts
// src/env.d.ts
/// <reference types="@cedar-design/resolver-react/globals" />
/// <reference types="@cedar-design/resolver-react/icons" />
```
