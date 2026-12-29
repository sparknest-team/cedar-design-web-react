## 内置主题与动态种子生成 {#themes-presets}

从 `@cedar-design/ui-react` 或 `@cedar-design/ui-react/themes` 导入 `Themes` 与 `fromSeed`：

| 入口 | 亮色 / 参数 | 暗色 / 返回值 |
| --- | --- | --- |
| 默认青绿色预设 | `Themes.default.light` | `Themes.default.dark` |
| OKLCH 动态种子生成 | `Themes.fromSeed({ primary, mode, radius, density, ... })` | `StyleVars`（可直接传给 `<ThemeProvider theme={...} />`） |

```tsx
import { Themes } from "@cedar-design/ui-react/themes";
import { ThemeProvider } from "@cedar-design/ui-react/theme-provider";
import { Button } from "@cedar-design/ui-react/button";

const indigoTheme = Themes.fromSeed({
  primary: "#4f46e5",
  mode: "light",
  radius: "lg",
  density: "default",
});

export function SeededBrandPreview() {
  return (
    <ThemeProvider theme={indigoTheme}>
      <Button status="primary">种子品牌按钮</Button>
    </ThemeProvider>
  );
}
```

`theme` 支持 `'light'`、`'dark'` 或 `Themes` 预设 / `fromSeed` 返回的变量映射表；省略时继承外层 `ThemeProvider`。显式 `theme` 边界会重新计算已加载组件的变量别名；`styleVars` 在预设之上叠加局部自定义变量，内层同名变量优先，传入 `null` 可清空本层局部覆盖。库内声明式菜单、对话框和下拉弹层通过 React Context 自动继承所属 `ThemeProvider`，挂载到 `document.body`、自定义 `popupContainer` 或内联容器均适用。

## 圆角与几何形状正交分层 {#themes-radius}

Cedar 将控件圆角拆分为三层正交职责，使品牌皮肤切换与局部组件造型互不耦合：

| 层级 | 控制方式 | 设计意图与适用场景 |
| --- | --- | --- |
| 皮肤默认圆角 | `--c-sys-radius-sm / md / lg / pill`（或 `Themes.fromSeed({ radius })`）与 `--c-button-border-radius`、`--c-tag-border-radius`、`--c-search-field-border-radius` | 统一定义应用或局部主题区域的默认圆角风格。需要整套界面偏锐利或偏圆润时，在 `ThemeProvider` 的主题预设或 `styleVars` 中调整变量即可。 |
| 局部几何形态 | 组件 `shape` 属性（`Button` 支持 `'default' \| 'rounded' \| 'pill' \| 'circle'`；`ButtonGroup`、`Tag`、`Search`、`Switch` 支持 `'default' \| 'rounded' \| 'pill'`） | `'default'` 继承当前主题圆角变量；需要胶囊操作钮、纯图标圆形按钮或在胶囊主题内局部回退为圆角矩形时，显式传入 `shape="pill"`、`shape="circle"` 或 `shape="rounded"`。 |
| 视觉填充层级 | 组件 `variant` 属性（`default`、`standard`、`outline`、`tonal`、`text` 等） | 仅控制底色、描边与文字对比层级，不改变外轮廓圆角，可与任意 `shape` 和主题圆角自由组合。 |

## 变量分层与覆盖边界 {#themes-layers}

| 层级 | 示例 | 职责与覆盖约束 |
| --- | --- | --- |
| 品牌与语义色阶 | `--c-primary-1…10`、`--c-sys-color-content-primary`、`--c-sys-color-accent` | 构建品牌色板、通用文字／表面语义及跨控件交互强调色 |
| 共享组件原型 | `--c-sys-popup-border-radius`、`--c-sys-popup-shadow`、`--c-sys-option-border-radius`、`--c-sys-control-border-radius`、`--c-sys-surface-card-border-radius` | **一行全局联动**所有下拉弹层、Popover、列表选项、卡片容器及内部共享编辑面板，无需逐个组件重复书写 |
| 公开组件变量 | `--c-button-border-radius`、`--c-dialog-background-color`、`--c-field-border-radius` | 定向定制单个组件或输入外壳外观 |
| 内部实现变量 | `--c-internal-*`（及驼峰 `cInternal*`） | **严禁覆盖**：用于内部状态寄存器、父子节点联动计算与 JS 运行时测量，`StyleVars` 类型会在编译期通过 `never` 直接拦截 |

完整 System 目录见 [Design Token 与 CSS 变量](doc:guide/design-tokens)，各组件可覆盖变量清单见对应组件文档底部的 `CSS Variables` 章节。

## API {#themes-api}

### Themes.fromSeed(seed, options?)

基于 OKLCH 感知均匀色彩空间，从单个主色种子自动推导 10 级亮／暗色阶、状态色、表面对比、圆角刻度、阴影风格与控件密度：

| 参数字段 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `primary` | 品牌主色种子（支持 Hex / RGB / OKLCH 等标准 CSS 颜色） | `string` | `'#00bebe'` |
| `accent` | 交互选中强调色（省略时跟随 `primary`） | `string` | — |
| `surface` / `content` | 自定义页面表面基调色与主文字前景基调色 | `string` | — |
| `info` / `success` / `warning` / `danger` | 功能状态色种子 | `string` | — |
| `mode` | 亮暗色彩模式 | `'light' \| 'dark'` | `'light'` |
| `radius` | 全局圆角预设或分档覆盖 | `'none' \| 'sharp' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'pill' \| { sm?, md?, lg?, pill? }` | `'md'` |
| `shadow` | 浮层阴影预设或三档覆盖 | `'none' \| 'flat' \| 'crisp' \| 'soft' \| 'brutal' \| { sm?, md?, lg? }` | — |
| `density` | 五档控件高度密度预设 | `'compact' \| 'default' \| 'comfortable'` | `'default'` |
| `backdropBlur` | 浮层背景毛玻璃模糊度预设 | `'none' \| 'sm' \| 'md' \| 'lg' \| string` | `'none'` |
| `fontFamily` | 作用域字体族（映射 `--c-sys-font-family`） | `string` | — |

### ThemeProvider Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `theme` | 亮暗模式（`'light' \| 'dark'`）或主题变量表，省略时继承外层主题 | `ThemeProviderTheme` | — |
| `styleVars` | 在预设之上叠加本层 CSS 变量，传 `null` 清空本层局部覆盖 | `StyleVars \| null` | `{}` |
| `tag` | 渲染主题作用域的包裹 HTML 标签名 | `string` | `'div'` |
| `children` | 主题作用域内的子内容 | `ReactNode` | — |

### ThemeProvider Static Methods

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `setPropsDefaults` | `(next: ThemeProviderDefaults) => void` | 配置 `ThemeProvider` 的全局默认属性，`styleVars` 支持纯工厂函数 `() => StyleVars`。 |

## Types

```ts
import {
  Themes,
  fromSeed,
  ThemeProvider,
  type ThemeSeed,
  type FromSeedOptions,
  type ThemeRadiusPreset,
  type ThemeShadowPreset,
  type ThemeDensityPreset,
  type ThemeBlurPreset,
  type StyleVarName,
  type StyleVars,
  type ThemeProviderMode,
  type ThemeProviderTheme,
  type ThemeProviderProps,
} from "@cedar-design/ui-react";
```

## CSS Variables

| 变量名 | 说明 |
| --- | --- |
| `--c-primary-1` … `--c-primary-10` | 主色阶（默认映射 `--c-brand-*`） |
| `--c-brand-1` … `--c-brand-10` | 品牌 10 级色阶 |
| `--c-success-*` / `--c-danger-*` / `--c-warning-*` / `--c-info-*` | 功能状态 10 级色阶 |
| `--c-gray-1` … `--c-gray-10` | 中性灰阶 |
| `--c-sys-color-content-primary` … `--c-sys-color-content-decorative` | 文本与图标前景语义（对应 `c-content-*` 工具类） |
| `--c-sys-color-surface-page` … `--c-sys-color-surface-overlay` | 页面与多层容器表面语义（对应 `c-surface-*` 工具类） |
| `--c-sys-color-fill-subtle` … `--c-sys-color-fill-strong` | 中性填充语义（对应 `c-fill-*` 工具类） |
| `--c-sys-color-border-subtle` … `--c-sys-color-border-strong` | 描边与分割线语义（对应 `c-border-*` 工具类） |
| `--c-color-scheme` | 主题色彩方案标识（`light` / `dark`） |

完整色阶见 [色板 Palette](doc:guide/style/palette)，语义工具类见 [颜色工具类](doc:guide/style/color)。
