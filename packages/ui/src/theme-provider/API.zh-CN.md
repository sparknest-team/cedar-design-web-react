## ThemeProvider API

从 `@cedar-design/ui-react/theme-provider` 导入 `ThemeProvider`、`ThemeProviderProps`、`ThemeProviderDefaults`、`ThemeProviderInstance`、`StyleVarName`、`StyleVars`、`ThemeProviderMode`、`ThemeProviderTheme`。

`ThemeProvider` 为包裹内容设定局部主题，消费主题上下文的 Portal 浮层也会继承这套设置；页面根节点保留自身的主题。变量名支持完整的 `--c-` 前缀写法（`--c-${string}`）或带库前缀的驼峰写法（`c${Capitalize<string>}`），变量值使用 CSS 字符串（需要时带上单位）。向通过 Portal 渲染的浮层传递变量时，请在来源 `ThemeProvider` 的 `styleVars` 上配置。

### ThemeProvider 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `theme` | `'light' \| 'dark' \| StyleVars` | `-` | 接收 `'light'`、`'dark'` 或预设变量表；省略时继承外层主题。预设变量表可通过 `--c-color-scheme` 指定亮暗模式。 |
| `styleVars` | `StyleVars \| null` | `{}` | 在继承的覆盖值上叠加局部主题变量；传入 `null` 会撤销本层局部覆盖并恢复外层继承值。 |
| `tag` | `string` | `'div'` | 渲染局部主题作用域的包裹 HTML 标签名。 |

### ThemeProvider 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 局部主题作用域内的子内容。 |

### ThemeProvider 实例引用

`ref`（类型 `ThemeProviderInstance`，即 `HTMLElement`）指向由 `tag` 生成的包裹 DOM 元素。

### ThemeProvider 静态方法

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `setPropsDefaults` | `(next: ThemeProviderDefaults) => void` | 配置 `ThemeProvider` 的全局默认属性。`ThemeProviderDefaults` 中的 `styleVars` 支持变量表、`null` 或返回其中之一的纯函数（`StyleVars \| null \| (() => StyleVars \| null)`）。使用默认值的各个实例会独立执行工厂函数求值；实例显式传入的变量表或 `null` 优先级更高。可通过 `ThemeProvider.setPropsDefaults({ styleVars: undefined })` 重置默认配置。 |
