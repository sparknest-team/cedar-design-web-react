使用 `CThemeProvider` 统一管理应用根部和局部区域的主题。`theme` 接收 `'light' | 'dark'`、内置品牌预设或 `Themes.fromSeed` 生成的主题对象，`styleVars` 接收局部自定义 CSS 变量；不会修改 `html` 节点，也不会影响页面上其他独立应用根节点。

### 如何选择

| 定制场景 | 推荐做法 | 适用边界 |
| --- | --- | --- |
| 默认主题切换亮／暗模式 | `<CThemeProvider theme={mode}>`（`'light' \| 'dark'`）或 `Themes.default[mode]` | 直接复用内置默认青绿色体系，无需调用 `fromSeed` |
| 切换内置品牌皮肤（如 Firefly） | `<CThemeProvider theme={Themes.firefly[mode]}>` | 一键启用双品牌色（亮黄绿主按钮 + 辅助紫交互强调 + 胶囊圆角）及配套亮暗适配 |
| 自定义企业品牌主色／圆角／密度 | 预先用 `Themes.fromSeed({ primary, accent, mode, ... })` 生成亮／暗主题并传给 `theme` | **全局换品牌色首选**：1 个种子色自动推导 OKLCH 10 阶色板、选中表面与实心按钮自动反差文字色 |
| 统一修改一类共享结构（所有弹层、选项） | 在 `CThemeProvider` 的 `styleVars` 覆盖 `--c-sys-popup-border-radius` 等 System 共享原型变量 | 一行联动所有下拉框、Popover、列表选项与内部共享子面板 |
| 只改单个组件或局部区域外观 | 在 `styleVars` 或局部容器覆盖 `--c-button-border-radius` 等公开 Component Token | 影响边界最清晰，不会波及其他组件 |

## 基础示例

### 预设切换

通过 `Themes.default` 与 `Themes.firefly` 在内置品牌及亮／暗模式之间响应式切换。

<demo src="./__demos__/ThemesDemo.zh-CN.tsx"></demo>

### 动态种子主题（fromSeed）

当内置预设不满足业务品牌色时，使用 `Themes.fromSeed` 从 1 个主色（或 `primary + accent` 双品牌色）实时推导完整亮／暗主题、圆角档位与自动对比度前景色。

<demo src="./__demos__/SeedThemeDemo.zh-CN.tsx"></demo>

### 变量覆盖

通过 `styleVars` 在当前主题边界覆盖公开 CSS 变量，优先级高于主题预设默认值。

<demo src="../theme-provider/__demos__/ThemeVariables.zh-CN.tsx"></demo>

## 局部主题

### 根部与嵌套

通过 `ThemeProvider` 为局部子树设定主题并支持嵌套覆盖；挂载到 `body` 的下拉弹层也会自动继承所属主题。

<demo src="../theme-provider/__demos__/ThemeNested.zh-CN.tsx"></demo>
