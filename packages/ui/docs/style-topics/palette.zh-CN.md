Cedar 的色阶以标准 CSS 颜色变量（W3C DTCG 2025.10 规范）提供，前缀统一为 `--c-*`（与移动端 Maple 的 `--mp-*` 同构）。常规业务界面推荐优先使用 [颜色工具类](doc:guide/style/color) 或 `--c-sys-color-*` 语义变量（详见 [Design Token 与 CSS 变量](doc:guide/design-tokens)）；需要精细控制色阶层次或定制品牌底层色板时，再直接引用色阶变量。

## 十级功能与色相色阶（1–10）

每个色系包含从浅到深的 `1` 至 `10` 共十级标准 CSS 颜色值（在暗色主题 `:root[cedar-theme="dark"]` 或 `<ThemeProvider theme="dark">` 下会自动翻转明度阶梯），可直接赋给任意 CSS 颜色属性，也可配合现代 `color-mix()` 混合半透明底色：

```css
.status-chip {
  color: var(--c-primary-6);
  border: 1px solid color-mix(in srgb, var(--c-primary-6) 32%, transparent);
  background: color-mix(in srgb, var(--c-primary-6) 12%, transparent);
}
```

| 色系分类 | 变量名范围 | 默认主色值（亮色 `6` 阶） | 说明 |
| --- | --- | --- | --- |
| 品牌与主色 | `--c-brand-1…10` / `--c-primary-1…10` | `#00bebe` | `--c-primary-*` 默认映射 `--c-brand-*` |
| 成功色 | `--c-success-1…10` | `#00b42a`（映射 `--c-green-*`） | 完成、正常在线与通过反馈 |
| 警告色 | `--c-warning-1…10` | `#ff7d00`（映射 `--c-orange-*`） | 风险预警、待处理与降级提示 |
| 危险色 | `--c-danger-1…10` | `#f53f3f`（映射 `--c-red-*`） | 错误校验、高危告警与破坏性操作 |
| 信息与链接 | `--c-info-1…10` / `--c-link-1…10` | `#165dff`（映射 `--c-arcoblue-*`） | 提示信息与超链接状态 |
| 中性灰阶 | `--c-gray-1…10` | `#f7f8fa` … `#1d2129` | 表面填充、描边分割线与文本层级底层灰阶 |
| 扩展色相 | `--c-red-*`、`--c-orangered-*`、`--c-orange-*`、`--c-gold-*`、`--c-yellow-*`、`--c-lime-*`、`--c-green-*`、`--c-cyan-*`、`--c-blue-*`、`--c-arcoblue-*`、`--c-purple-*`、`--c-pinkpurple-*`、`--c-magenta-*` | 各自 `1…10` 十级刻度 | 图表分类、标签色卡与多维度状态区分 |

## 品牌色板定制

`--c-primary-1…10` 默认指向 `--c-brand-1…10`。推荐通过 `Themes.fromSeed({ primary })` 自动按 OKLCH 感知空间生成完整的亮／暗 10 级色阶（详见 [主题定制](doc:themes)），也可以在 `ThemeProvider` 的 `styleVars` 中按阶精确覆盖：

```tsx
import { Themes } from "@cedar-design/ui-react/themes";
import { ThemeProvider } from "@cedar-design/ui-react/theme-provider";

const customBrand = Themes.fromSeed({ primary: "#2563eb", mode: "light" });

export function BrandSection({ children }: { children: React.ReactNode }) {
  return <ThemeProvider theme={customBrand}>{children}</ThemeProvider>;
}
```
