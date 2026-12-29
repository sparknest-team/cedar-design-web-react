导入 `@cedar-design/ui-react/style` 后，可使用 Cedar 桌面端内置排版工具类统一管理标题字阶、数据看板数字排版、字号、字重、对齐方式与行高。请始终根据文档大纲语义选择 HTML 标题标签（`<h1>`–`<h4>`、`<p>`），再通过排版类名控制视觉字阶。

## 字阶组合预设（Type Scale）

字阶组合类同时绑定字体族、字号、字重与行高，适合直接用于卡片标题、副标题、正文和数据指标：

| 类名 | 字体族变量 | 字号变量 / 默认尺寸 | 字重与行高 |
| --- | --- | --- | --- |
| `c-text-heading-1-semibold` | `--c-font-regular` | `--c-font-size-heading-4`（`40px`） | `600` / `--c-line-height-default` |
| `c-text-heading-2-semibold` | `--c-font-regular` | `--c-font-size-heading-3`（`32px`） | `600` / `--c-line-height-default` |
| `c-text-heading-3-semibold` | `--c-font-regular` | `--c-font-size-heading-2`（`24px`） | `600` / `--c-line-height-default` |
| `c-text-heading-4-semibold` | `--c-font-regular` | `--c-font-size-heading-1`（`20px`） | `600` / `--c-line-height-default` |
| `c-text-subtitle-1-regular` / `c-text-subtitle-1-semibold` | `--c-font-regular` | `--c-font-size-subtitle-2`（`18px`） | `400` 或 `600` / `--c-line-height-default` |
| `c-text-subtitle-2-regular` / `c-text-subtitle-2-semibold` | `--c-font-regular` | `--c-font-size-subtitle-1`（`16px`） | `400` 或 `600` / `--c-line-height-default` |
| `c-text-body-1-regular` / `c-text-body-1-semibold` | `--c-font-regular` | `--c-font-size-body-2` | `400` 或 `600` / `--c-line-height-default` |
| `c-text-body-2-regular` / `c-text-body-2-semibold` | `--c-font-regular` | `--c-font-size-body-1` | `400` 或 `600` / `--c-line-height-default` |
| `c-text-number-1-bold` … `c-text-number-5-bold` | `--c-font-number-bold` | `40px / 32px / 24px / 20px / 18px` | `700`（数字看板阶梯行高） |
| `c-text-number-6-regular` / `c-text-number-6-bold` | `--c-font-number-*` | `--c-font-size-subtitle-1`（`16px`） | `400` 或 `700` |
| `c-text-number-7-regular` / `c-text-number-7-bold` | `--c-font-number-*` | `--c-font-size-body-2` | `400` 或 `700` |

## 单项排版工具类

需要单独微调某一项排版属性时，可组合以下单项工具类（若接入了 UnoCSS / Tailwind Preset，也可使用 `c-text-xs / sm / md / lg` 等带 `c-` 前缀的原子类）：

| 类别 | 类名 | 对应 CSS 属性与变量 |
| --- | --- | --- |
| 文本对齐 | `c-text-left`、`c-text-center`、`c-text-right`、`c-text-justify` | `text-align: left / center / right / justify` |
| 字号档位 | `font-size-body-1`、`font-size-body-2`、`font-size-subtitle-1`、`font-size-subtitle-2`、`font-size-heading-1…4`、`font-size-display-1…2` | `font-size: var(--c-font-size-*)` |
| 字体族 | `font-regular`、`font-number`、`font-number-bold`、`font-number-regular` | `font-family: var(--c-font-*)` |
| 字重阶梯 | `font-weight-thin`（`100`）、`font-weight-x-light`（`200`）、`font-weight-light`（`300`）、`font-weight-regular`（`400`）、`font-weight-medium`（`500`）、`font-weight-semibold`（`600`）、`font-weight-bold`（`700`）、`font-weight-x-bold`（`800`）、`font-weight-xx-bold`（`900`） | `font-weight: var(--c-font-weight-*)` |
| 紧凑行高 | `line-height-1` | `line-height: var(--c-line-height-default)`（`1.5715`） |
