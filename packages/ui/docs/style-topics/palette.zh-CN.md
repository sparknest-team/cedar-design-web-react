Cedar 色阶以标准 CSS 颜色变量形式提供，前缀统一为 `--c-*`（与 Maple 的 `--mp-*` 同构）。
业务页优先使用 [颜色工具类](doc:guide/style/color)（如 `c-content-primary`、`c-fill-subtle`）；需要精细色阶或主题覆盖时再直接引用色阶变量，分层体系见 [Design Token 与 CSS 变量](doc:guide/design-tokens)。

暗色模式下色阶会随 `:root[cedar-theme=dark]` 或 `<ThemeProvider>` 自动翻转映射。

### 功能色阶（1–10）

色阶变量已是完整颜色值，可直接赋给 CSS 属性或配合 `color-mix()` 计算透明度：

```css
color: var(--c-primary-6);
background: color-mix(in srgb, var(--c-primary-6) 12%, transparent);
```

```tsx
<div style={{ background: "var(--c-primary-6)", color: "#fff" }}>primary-6</div>
<div style={{ background: "var(--c-success-6)", color: "#fff" }}>success-6</div>
```

定制主色示例：

```tsx
import Themes from "@cedar-design/ui-react/themes";
import { ThemeProvider } from "@cedar-design/ui-react/theme-provider";

const brandVars = Themes.fromSeed({ primary: "#00bebe" });

<ThemeProvider styleVars={brandVars}>{children}</ThemeProvider>
```

`--c-primary-*` 映射到 `--c-brand-*`，覆盖 brand 色阶或通过 `Themes.fromSeed` 生成种子变量即可联动主色。更多见 [主题定制](doc:themes)。

## 基础示例

### 色阶预览

<demo src="palette-colors"></demo>
