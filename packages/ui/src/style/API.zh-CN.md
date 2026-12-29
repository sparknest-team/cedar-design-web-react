## 样式入口

在应用入口导入 `@cedar-design/ui-react/style` 或 `@cedar-design/ui-react/style.css`，即可加载组件样式、`--c-*` 主题变量和内置语义工具类；按需引入单个组件样式（如 `@cedar-design/ui-react/button/style`）时也会自动带入基础主题变量与内置工具类。需要完整布局与间距原子类（如 `c-flex`、`c-p-16`）时，可配合 `@cedar-design/preset-unocss-react` 或 `@cedar-design/preset-tailwindcss-react` 使用。内置工具类可通过 `ThemeProvider` 将亮色、暗色或变量覆盖限定在局部区域内。

### 颜色与主题工具类

| 类名 | 作用属性 | 说明 |
| --- | --- | --- |
| `c-content-primary` | `color` | 一级主要文字颜色（读取 `--c-sys-color-content-primary`）。 |
| `c-content-secondary` | `color` | 二级次要文字颜色（读取 `--c-sys-color-content-secondary`）。 |
| `c-content-tertiary` | `color` | 三级辅助文字颜色（读取 `--c-sys-color-content-tertiary`）。 |
| `c-content-decorative` | `color` | 四级禁用或占位文字颜色（读取 `--c-sys-color-content-decorative`）。 |
| `c-surface-default` | `background-color` | 常规卡片与容器表面底色（读取 `--c-sys-color-surface-default`）。 |
| `c-surface-page` | `background-color` | 页面底层画布背景色（读取 `--c-sys-color-surface-page`）。 |
| `c-surface-raised` | `background-color` | 抬升容器表面底色（读取 `--c-sys-color-surface-raised`）。 |
| `c-surface-muted` | `background-color` | 一级填充背景色（读取 `--c-sys-color-surface-muted`）。 |
| `c-fill-subtle` | `background-color` | 二级填充背景色（读取 `--c-sys-color-fill-subtle`）。 |
| `c-fill-default` | `background-color` | 三级填充背景色（读取 `--c-sys-color-fill-default`）。 |
| `c-fill-strong` | `background-color` | 四级填充背景色（读取 `--c-sys-color-fill-strong`）。 |
| `c-border-subtle` | `border-color` | 一级边框颜色（读取 `--c-sys-color-border-subtle`）。 |
| `c-border-default` | `border-color` | 二级边框颜色（读取 `--c-sys-color-border-default`）。 |
| `c-border-emphasis` | `border-color` | 三级边框颜色（读取 `--c-sys-color-border-emphasis`）。 |
| `c-border-strong` | `border-color` | 四级边框颜色（读取 `--c-sys-color-border-strong`）。 |

### 排版与层级工具类

请根据内容的文档结构语义选用对应的 HTML 标题层级，并结合以下排版与阴影工具类控制视觉表现：

| 类名 | 作用范围 | 说明 |
| --- | --- | --- |
| `c-text-subtitle-1-semibold` | 字阶与字重 | 副标题半粗体排版样式。 |
| `c-text-body-2-regular` | 字阶与字重 | 正文常规排版样式。 |
| `c-elevation--2` | `box-shadow` | 为浮起表面设置 2 级阴影（支持 `c-elevation--0` 至 `c-elevation--24`）。 |
