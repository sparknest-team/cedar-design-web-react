使用 `CThemeProvider` 统一管理应用根部和局部区域的主题。`theme` 接收 `'light'` / `'dark'` 或品牌预设对象，`styleVars` 接收自定义 CSS 变量；不会修改 `html` 节点。

包裹整个应用时作为全局主题，包裹子树时作为局部主题；两者遵循相同的继承规则，不会修改 `html`，也不会影响其他应用根节点。

## 基础示例

### 预设切换

通过 `Themes.default.light` 与 `Themes.default.dark` 在亮色和暗色品牌预设之间切换。

<demo src="./__demos__/ThemesDemo.zh-CN.tsx"></demo>

### 变量覆盖

通过 `styleVars` 在当前主题边界覆盖公开 CSS 变量，优先级高于主题预设默认值。

<demo src="../theme-provider/__demos__/ThemeVariables.zh-CN.tsx"></demo>

## 局部主题

### 根部与嵌套

通过 `ThemeProvider` 为局部子树设定主题并支持嵌套覆盖；挂载到 `body` 的下拉弹层也会自动继承所属主题。

<demo src="../theme-provider/__demos__/ThemeNested.zh-CN.tsx"></demo>
