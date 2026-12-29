Cedar 面向桌面端与中后台应用，Maple 面向移动端触控应用。请根据输入设备、交互密度与页面形态选择对应平台，不建议仅通过视口缩放替代移动端交互规范。接入前请核对所安装包的 `peerDependencies`，并在目标浏览器中完成验证。

## React 版本与服务端渲染（SSR / RSC）兼容性

- **React 版本范围**：持续兼容验证目标为 **React 18.3.1+** 与 **React 19.x**（`peerDependencies` 声明为 `^18.3.1 || ^19.0.0`）。使用 React 19.2 `<Activity>` 离屏保活时，选择类组件与输入组件会自动取消隐藏期间的在途异步请求并清理组字草稿。
- **SSR 与水合（Hydration）**：组件内部基于 `React.useId` 与确定性首屏输出实现，支持 `renderToString`、`renderToPipeableStream` 与零可恢复错误（zero recoverable errors）的客户端水合。
- **Table 首屏默认筛选**：在 SSR 首屏需要直接输出筛选后的表格行时，请通过 `columns` 数组配置列并声明 `filterable.defaultFilteredValue`；仅使用 `<TableColumn>` 子节点声明列时，服务端首屏不预设客户端筛选状态。
- **Next.js App Router（RSC）**：所有交互组件入口顶部均内置标准 `"use client"` 指令，可在 Next.js 14–16+ App Router 的服务端组件中直接导入或向客户端组件边界传递，按需样式会随构建静态提取。

## 弹层的服务端渲染与 Portal 挂载

`Dialog`、`Drawer`、`Popover`、`Tooltip`、`Select` 等浮层组件默认在客户端通过 `createPortal` 挂载到 `document.body`。

- **服务端首屏渲染**：Node 环境下不存在 `document.body`，默认挂载到 `body` 的浮层会在客户端完成水合后挂载显示，避免破坏 `<body>` 与应用根节点的水合结构；命令式服务（如 `Dialog.confirm(...)`、`Drawer.open(...)`、`Message.info(...)`、`Notification.info(...)`）在 SSR 期间调用也是安全的无副作用空操作。
- **首屏内联直出**：若业务需要在 SSR HTML 首屏直接输出展开的浮层或预览节点（例如内联弹层或 `ImagePreview`），可显式传入 `popupContainer={false}` 让浮层原地内联渲染。

## 标准双格式产物规范（ESM-First）

`@cedar-design/ui-react`、`@cedar-design/icons-react`、`@cedar-design/shared-react` 与 `@cedar-design/use-react` 全部遵循统一的现代 ESM-First 双产物标准：

| 维度 | 规范约定 |
| --- | --- |
| 包模块类型 | `"type": "module"` |
| ESM 产物 | `es/**/*.js`（配对 `es/**/*.d.ts`，保留原生 `import` / `export` 供 Tree-Shaking） |
| CommonJS 产物 | `es/**/*.cjs`（配对 `es/**/*.d.cts`，供 Node CJS / Jest 等 `require()` 环境消费） |
| JavaScript 语法目标 | **ES2019**（发布前已转译可选链 `?.` 与空值合并 `??`） |
| 导出映射 | 通过标准 `package.json` `"exports"` 暴露根入口、组件子路径（`./<component>`）与按需样式入口（`./<component>/style`） |

## 现代构建工具兼容矩阵

| 构建工具 | `"exports"` 与 `"type": "module"` | 按需引入方式 | 额外模块解析配置 |
| --- | --- | --- | --- |
| **Vite 5–8+** | 原生支持 | `unplugin-auto-import/vite` + `CedarResolver` | 无需额外配置 |
| **Rsbuild / Rspack** | 原生支持 | `unplugin-auto-import/rspack` + `CedarResolver` | 无需额外配置 |
| **Webpack 5** | 原生支持 | `unplugin-auto-import/webpack` + `CedarResolver` | 无需额外配置 |
| **Next.js 14–16+** | 原生支持 | 标准子路径导入或 `webpack` 插件 | 无需额外配置 |
| **Rollup / Rolldown** | 原生支持 | `unplugin-auto-import/rollup` + `CedarResolver` | 无需额外配置 |

## 存量老项目兼容（Webpack 4）

Webpack 4 诞生于 Node `"exports"` 与 `"type": "module"` 定稿之前：它不识别 `package.json` 的 `"exports"` 子路径映射、默认 `resolve.extensions` 不包含 `.cjs`，且遇到 `"type": "module"` 时会触发无 `fullySpecified: false` 开关的严格 ESM 校验。

存量 Webpack 4 业务工程接入时，在项目的 CommonJS `webpack.config.cjs` / `webpack.config.js` 中合并以下模块解析、`alias` 与 Babel 规则即可（组件库自身产物已预编译至 ES2019，可排除在组件库目录的重复 Babel 转译之外，或仅通过 `javascript/auto` 处理 ESM/CJS 互操作）：

```js
const path = require("path");
const AutoImport = require("unplugin-auto-import/webpack");
const { CedarResolver } = require("@cedar-design/resolver-react");

const uiRoot = path.dirname(require.resolve("@cedar-design/ui-react/package.json"));
const iconsRoot = path.dirname(require.resolve("@cedar-design/icons-react/package.json"));

module.exports = {
  mode: "production",
  resolve: {
    // 1. 补齐 .mjs / .cjs 扩展名解析
    extensions: [".mjs", ".js", ".cjs", ".jsx", ".ts", ".tsx", ".json"],
    // 2. 为不支持 package.json "exports" 的 Webpack 4 映射公开样式与组件子路径（精确样式置于前缀之前）
    alias: {
      "@cedar-design/ui-react/style$": path.join(uiRoot, "es/style.css"),
      "@cedar-design/ui-react/reset.css$": path.join(uiRoot, "reset/index.css"),
      "@cedar-design/ui-react": path.join(uiRoot, "es"),
      "@cedar-design/icons-react/style.css$": path.join(iconsRoot, "style.css"),
      "@cedar-design/icons-react$": path.join(iconsRoot, "dist/index.js"),
    },
  },
  module: {
    rules: [
      { test: /\.css$/, use: ["style-loader", "css-loader"] },
      {
        // 3. 使用 javascript/auto 兼容 "type": "module" 包的 ESM Tree-Shaking 与 CJS 互操作
        test: /\.[cm]?js$/,
        include: /node_modules\/@(cedar-design|maple-design|sparknest)/,
        type: "javascript/auto",
      },
      {
        // 4. 对业务源码及其他高于 ES2019 的第三方依赖做 Babel 语法降级，保留 ESM
        test: /\.[cm]?js$/,
        exclude: file => file.startsWith(uiRoot + path.sep),
        type: "javascript/auto",
        use: {
          loader: "babel-loader",
          options: {
            babelrc: false,
            configFile: false,
            presets: [["@babel/preset-env", { targets: { chrome: "70" }, modules: false }]],
          },
        },
      },
    ],
  },
  plugins: [
    AutoImport({
      resolvers: [CedarResolver()],
      dts: false,
    }),
  ],
};
```

### 配置要点与适用边界

- **前缀 alias 顺序**：精确样式入口（`style$`、`reset.css$`）必须排在包名前缀 `@cedar-design/ui-react` 之前，使组件子路径（如 `@cedar-design/ui-react/button` 与 `@cedar-design/ui-react/button/style`）命中 `es/` 目录下的物理文件。
- **语法目标与浏览器 CSS 边界**：上述 Babel `chrome: "70"` 仅用于让 Webpack 4 的 Acorn 解析器处理业务依赖中的现代 JS 语法，不代表组件库提供旧版浏览器的运行时 API polyfill 或现代 CSS（如 `color-mix()`、`:has()`）降级；请务必在目标浏览器实机验证视觉与交互。

[LLM 文档](doc:guide/llms) · [按需引入](doc:guide/import-on-demand) · [Maple Design Mobile](https://maple.show/react/)
