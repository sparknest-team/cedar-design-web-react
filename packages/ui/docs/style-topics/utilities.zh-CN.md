Cedar 与移动端组件库 Maple 保持工具类语义与结构一致，**所有类名均带库前缀**（Cedar 为 `c-`，Maple 为 `mp-`），对应 CSS 变量前缀分别为 `--c-*` 与 `--mp-*`，避免跨端或与第三方样式库混用撞名；不提供无前缀别名。

| 维度 | Cedar（桌面端） | Maple（移动端） |
| --- | --- | --- |
| 类名前缀 | `c-content-primary`、`c-mt-16` | `mp-content-primary`、`mp-mt-16` |
| 提供形态 | 内置语义工具类 + UnoCSS / Tailwind Preset | 独立工具类 + UnoCSS / Tailwind Preset |
| CSS 变量 | `--c-*` | `--mp-*` |
| 暗色与主题 | 只切换 Token 变量值，类名保持不变 | 同左 |
| 原子化 Preset | `@cedar-design/preset-unocss-react` / `@cedar-design/preset-tailwindcss-react` | `@maple-design/preset-unocss-react` / `@maple-design/preset-tailwindcss-react` |

### 引入方式

在应用入口引入 `@cedar-design/ui-react/style`（或按需引入任意组件样式 `@cedar-design/ui-react/<component>/style`）即可自动加载 `--c-*` 主题变量与内置语义颜色、排版、海拔阴影工具类：

```ts
import "@cedar-design/ui-react/style";
```

十级基础色阶变量（`--c-red-1…10`、`--c-primary-1…10` 等）见 [色板 Palette](doc:guide/style/palette)，不生成全量静态工具类；弹性布局、数值间距、尺寸与文本溢出原子类由 UnoCSS / Tailwind Preset 在构建期按需生成。

### 分册导航

| 页面 | 内容范围 |
| --- | --- |
| [颜色工具类 Color](doc:guide/style/color) | 文字前景、中性填充、容器表面、语义边框与状态颜色类 |
| [常用写法](doc:guide/style/atomic-usage) | Flex / 间距 / 尺寸 / 文本溢出 / 圆角等日常 `c-*` 原子类速查 |
| [阴影与层级 Elevation](doc:guide/style/elevation) | `c-elevation--0` … `c-elevation--24` 二十五级立体阴影 |
| [字体排版 Typography](doc:guide/style/typography) | 桌面端字阶组合、字号、字族、字重、对齐与行高工具类 |
| [原子化配置](doc:guide/style/atomic-css) | `@cedar-design/preset-unocss-react` 与 `@cedar-design/preset-tailwindcss-react` 安装与配置 |

## 圆角与组件几何职责边界

- **布局容器与自定义节点**：使用原子圆角工具类（如 `c-rounded-md`）或 System 圆角变量（`--c-sys-radius-sm / md / lg / pill`）。
- **交互组件默认圆角**：由主题预设与组件公开圆角变量（如 `--c-button-border-radius`、`--c-tag-border-radius`、`--c-search-field-border-radius`）统一驱动，详见 [主题定制](doc:themes) 与 [Design Token 与 CSS 变量](doc:guide/design-tokens)。
- **单实例几何形态**：优先使用组件的 `shape` 属性（`'default' | 'rounded' | 'pill' | 'circle'`）做双向几何覆写，不要在外层通过圆角工具类硬改组件内部 DOM；`variant` 属性仅负责填充与描边层级。
