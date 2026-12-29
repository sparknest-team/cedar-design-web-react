语义颜色工具类统一带库前缀：Cedar 为 `c-*`，Maple 为 `mp-*`（对应 CSS 变量 `--c-*` 与 `--mp-*`）。完整十级色阶见 [色板 Palette](doc:guide/style/palette)，完整的语义角色定义见 [Design Token 与 CSS 变量](doc:guide/design-tokens)。

- **职责分工**：在业务 JSX 中直接使用语义类名（如 `c-content-primary`、`c-surface-raised`）；在局部样式或 `ThemeProvider` 中定制皮肤时覆盖 CSS 变量（如 `--c-sys-color-content-primary`）。
- **零暗色分支**：亮暗主题切换或嵌套 `<ThemeProvider theme="dark">` 时，所有语义类名自动读取当前作用域的颜色变量，业务代码无需编写暗色条件类名。
- **描边配合**：`c-border-*` 仅设置 `border-color`，请确保容器自身具备边框宽度与线型（如 `border: 1px solid` 或原子类 `c-border c-border-solid`）。

## 语义颜色工具类速查

### 文字与图标前景（Content）

| 类名 | 映射 CSS 变量 | 适用场景 |
| --- | --- | --- |
| `c-content-primary` | `var(--c-sys-color-content-primary)` | 标题、核心正文与普通表面主图标 |
| `c-content-secondary` | `var(--c-sys-color-content-secondary)` | 次要描述、辅助标签与说明文字 |
| `c-content-tertiary` | `var(--c-sys-color-content-tertiary)` | 占位提示与低强调补充信息 |
| `c-content-decorative` | `var(--c-sys-color-content-decorative)` | 非阅读类装饰线条与图形 |
| `c-content-disabled` | `var(--c-sys-color-content-disabled)` | 禁用态文字与图标 |
| `c-content-on-dark` | `var(--c-sys-color-content-on-dark)` | 已确认深色背景上的高反差浅色前景 |
| `c-content-on-bright` | `var(--c-sys-color-content-on-bright)` | 已确认亮色背景上的深色前景（暗色模式下仍保持深色） |

### 容器表面与画布背景（Surface）

| 类名 | 映射 CSS 变量 | 适用场景 |
| --- | --- | --- |
| `c-surface-page` | `var(--c-sys-color-surface-page)` | 应用底层页面画布背景 |
| `c-surface-default` | `var(--c-sys-color-surface-default)` | 卡片与常规内容容器表面 |
| `c-surface-raised` | `var(--c-sys-color-surface-raised)` | 抬升面板与浮层容器表面 |
| `c-surface-elevated` | `var(--c-sys-color-surface-elevated)` | 嵌套抬升容器与暗色高层级表面 |
| `c-surface-overlay` | `var(--c-sys-color-surface-overlay)` | 弹出菜单与气泡浮层表面 |
| `c-surface-muted` | `var(--c-sys-color-surface-muted)` | 弱化底色区块、表头或分组灰底容器 |
| `c-surface-disabled` | `var(--c-sys-color-surface-disabled)` | 禁用区域背景表面 |
| `c-bg-transparent` | `transparent` | 显式透明背景 |

### 中性填充与语义描边（Fill & Border）

| 类名 | 作用属性 | 映射 CSS 变量 |
| --- | --- | --- |
| `c-fill-subtle` | `background-color` | `var(--c-sys-color-fill-subtle)`（轻悬停与浅中性块面） |
| `c-fill-default` | `background-color` | `var(--c-sys-color-fill-default)`（轨道底槽与常规填充） |
| `c-fill-strong` | `background-color` | `var(--c-sys-color-fill-strong)`（高强调中性填充与占位底色） |
| `c-border-subtle` | `border-color` | `var(--c-sys-color-border-subtle)`（弱分隔线与内嵌分割） |
| `c-border-default` | `border-color` | `var(--c-sys-color-border-default)`（标准卡片与控件描边） |
| `c-border-emphasis` | `border-color` | `var(--c-sys-color-border-emphasis)`（悬停或中等强调边框） |
| `c-border-strong` | `border-color` | `var(--c-sys-color-border-strong)`（强对比边界描边） |

### 功能状态前景与浅底色（Status）

`primary`、`success`、`warning`、`danger`、`info` 五组状态均提供前景交互态与浅色底色工具类：

| 类名模式（`{status}` 支持 `primary \| success \| warning \| danger \| info`） | 作用属性 | 映射色阶 |
| --- | --- | --- |
| `c-{status}` | `color` | `var(--c-{status}-6)` |
| `c-{status}-hover` | `color` | `var(--c-{status}-5)` |
| `c-{status}-pressed` | `color` | `var(--c-{status}-7)` |
| `c-{status}-disabled` | `color` | `var(--c-{status}-3)` |
| `c-bg-{status}` | `background-color` | `var(--c-{status}-1)` |
