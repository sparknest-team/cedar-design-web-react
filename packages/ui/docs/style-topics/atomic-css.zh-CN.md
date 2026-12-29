## 职责分工与接入选择

Cedar 提供两层互补的样式工具能力，按项目是否接入原子化 CSS 构建器选择：

| 能力层级 | 包 / 样式入口 | 覆盖范围 | 何时使用 |
| --- | --- | --- | --- |
| **固定语义工具类 `c-*`** | `@cedar-design/ui-react/style`（按需加载组件样式时自动包含基础层） | 语义文字前景（`c-content-*`）、容器表面（`c-surface-*`）、中性填充（`c-fill-*`）、语义描边（`c-border-*`）、字阶排版与海拔阴影（`c-elevation--*`） | 不接入 UnoCSS / Tailwind 时直接使用，同时也是原子化项目的 `--c-*` 主题变量来源 |
| **UnoCSS / Tailwind Preset** | `@cedar-design/preset-unocss-react` 或 `@cedar-design/preset-tailwindcss-react` | 带 `c-` 前缀的完整原子化体系：Flex / Grid 布局、像素级间距与宽高（`1 = 1px`）、圆角、字号、响应式断点与主题色 | 需要使用 `c-flex`、`c-p-16`、`c-rounded-card`、`md:c-grid-cols-3` 等完整原子类的项目 |

Preset 是**构建期配置**而非运行时组件：配置一次后即可在 JSX `className` 中组合 `c-*` 类名。暗色切换与 `<ThemeProvider>` 局部主题只改变底层 `--c-*` CSS 变量，类名无需分支。日常分类速查见 [常用写法](doc:guide/style/atomic-usage)。

## 新手卡片示例

UnoCSS 与 Tailwind CSS v3 **二选一接入**，JSX 中的 `c-*` 类名完全一致：

```tsx
import { Button } from "@cedar-design/ui-react/button";

export function StarterAtomicCard() {
  return (
    <div className="c-flex c-max-w-md c-flex-col c-gap-12 c-rounded-card c-border c-border-solid c-border-border c-bg-surface c-p-16">
      <h3 className="c-m-0 c-text-lg c-text-primary">第一张原子化卡片</h3>
      <p className="c-m-0 c-text-sm c-text-content-secondary">
        组合带 c- 前缀的原子类完成布局与表面配色，自动跟随亮暗主题。
      </p>
      <div className="c-flex c-items-center c-justify-between c-gap-8 c-rounded-md c-bg-surface-muted c-p-12">
        <code>c-flex c-items-center c-gap-8</code>
        <span className="c-text-success">Success</span>
      </div>
      <div>
        <Button status="primary">保存配置</Button>
      </div>
    </div>
  );
}
```

## Preset 映射的 Cedar 主题刻度

### 1. 颜色 Theme Keys

主题色 key 使用无前缀语义名，编译生成的工具类统一带 `c-` 前缀（Tailwind v4 下为 `c:` 前缀）：

| Theme key | 绑定的 CSS 变量 | 背景类 | 文字类 | 边框颜色类 |
| --- | --- | --- | --- | --- |
| `body` | `--c-sys-color-surface-page` | `c-bg-body` | — | — |
| `surface` | `--c-sys-color-surface-default` | `c-bg-surface` | — | — |
| `surface-raised` | `--c-sys-color-surface-raised` | `c-bg-surface-raised` | — | — |
| `surface-muted` | `--c-sys-color-surface-muted` | `c-bg-surface-muted` | — | — |
| `content` | `--c-sys-color-content-primary` | — | `c-text-content` | — |
| `content-secondary` | `--c-sys-color-content-secondary` | — | `c-text-content-secondary` | — |
| `border` | `--c-sys-color-border-default` | — | — | `c-border-border` |
| `primary` | `--c-sys-color-action-primary` | `c-bg-primary` | `c-text-primary` | `c-border-primary` |
| `accent` | `--c-sys-color-accent` | `c-bg-accent` | `c-text-accent` | `c-border-accent` |
| `info` | `--c-sys-color-status-info` | `c-bg-info` | `c-text-info` | `c-border-info` |
| `success` | `--c-sys-color-status-success` | `c-bg-success` | `c-text-success` | `c-border-success` |
| `warning` | `--c-sys-color-status-warning` | `c-bg-warning` | `c-text-warning` | `c-border-warning` |
| `danger` | `--c-sys-color-status-danger` | `c-bg-danger` | `c-text-danger` | `c-border-danger` |
| `disabled` | `--c-sys-color-surface-disabled` | `c-bg-disabled` | `c-text-disabled` | — |

::: warning 避免动态字符串拼接类名
UnoCSS 与 Tailwind CSS 通过静态扫描源码提取完整类名。请勿编写 `` `c-bg-${status}` `` 这类动态模板字符串，而应使用完整类名映射表：`const toneMap = { success: "c-text-success", danger: "c-text-danger" }`。
:::

### 2. 字号、像素间距（`1 = 1px`）、圆角与断点

- **字号（Font Size）**：`c-text-xs`（`var(--c-font-size-xs)`）、`c-text-sm`（`var(--c-font-size-sm)`）、`c-text-md`（`var(--c-font-size-md)`）、`c-text-lg`（`var(--c-font-size-lg)`）。
- **间距与尺寸（Spacing `0..200`，`1 = 1px`）**：数值直接对应像素值，避免心算 `rem` 换算！例如 `c-p-16` = `16px`、`c-px-12` = `12px`、`c-mt-24` = `24px`、`c-gap-8` = `8px`、`c-h-32` = `32px`；同时保留 `c-w-full`、`c-w-1/2`、`c-mx-auto` 等标准比例类。
- **语义圆角（Border Radius）**：除 `c-rounded-sm / md / lg / pill`（映射 `--c-sys-radius-*`）外，还内置共享原型圆角 `c-rounded-control`（`--c-sys-control-border-radius`）、`c-rounded-popup`（`--c-sys-popup-border-radius`）与 `c-rounded-card`（`--c-sys-surface-card-border-radius`）。
- **响应式断点（Breakpoints / Screens）**：断点前缀本身**不加 `c-`**，统一为 `sm: 768px`、`md: 992px`、`lg: 1200px`、`xl: 1920px`（写法示例：`sm:c-grid-cols-2 lg:c-grid-cols-4`）。

## UnoCSS 接入（Vite 推荐）

```sh
pnpm add -D unocss @cedar-design/preset-unocss-react
```

```ts
// uno.config.ts
import { presetCedar } from "@cedar-design/preset-unocss-react";
import { defineConfig } from "unocss";

export default defineConfig({
  presets: [presetCedar()],
});
```

在 `vite.config.ts` 中注册 `UnoCSS()` 插件，并在 `src/main.tsx` 中确保加载 Cedar 主题变量与 `virtual:uno.css`：

```ts
// vite.config.ts
import react from "@vitejs/plugin-react";
import UnoCSS from "unocss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), UnoCSS()],
});
```

```ts
// src/main.tsx
import "@cedar-design/ui-react/style";
import "virtual:uno.css";
```

*(注：UnoCSS 预设默认屏蔽了原生 `c-shadow-*`，阴影请统一使用 Cedar 的 `c-elevation--0…24` 海拔体系。)*

## Tailwind CSS 接入（v3 与 v4）

```sh
pnpm add -D tailwindcss @cedar-design/preset-tailwindcss-react
```

### Tailwind CSS v3（生成 `c-*` 前缀）

```js
// tailwind.config.js
import { presetCedar } from "@cedar-design/preset-tailwindcss-react";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  presets: [presetCedar()],
};
```

在 `src/style.css` 中声明 `@tailwind base; @tailwind components; @tailwind utilities;`，并在 `main.tsx` 中引入 `@cedar-design/ui-react/style` 与 `./style.css`。

### Tailwind CSS v4（传入 `tailwindVersion: 4`，生成 `c:*` 变体前缀）

```js
// tailwind.config.js
import { presetCedar } from "@cedar-design/preset-tailwindcss-react";

export default {
  presets: [presetCedar({ tailwindVersion: 4 })],
};
```

```css
/* src/style.css */
@import "tailwindcss";
@config "../tailwind.config.js";
```

Tailwind v4 将 `prefix: "c"` 作为变体前缀处理，因此类名为 `c:p-16`、`c:bg-primary` 与 `c:md:grid-cols-3`。

## 可选自定义配置与 Maple 跨端说明

- **局部关闭或扩展映射**：`presetCedar({ colors, fontSize, breakpoints })`（Tailwind 中断点参数名为 `screens`）均支持传 `false` 关闭对应映射，或传入部分键值覆盖默认变量（如 `colors: { primary: "var(--app-brand)" }`）。
- **Maple 移动端对应包**：移动端项目请使用 `@maple-design/preset-unocss-react` 或 `@maple-design/preset-tailwindcss-react`（生成 `mp-*` 类名）。由于两套 Preset 使用同名语义 `theme` 键（`primary`、`surface` 等），且 Tailwind 的 `prefix` 为全局配置，请在同一构建实例中只加载当前目标端的一套 Preset。
