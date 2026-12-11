## Ripple API

从 `@cedar-design/ui-react/ripple` 导入 `Ripple`、`useRippleRef`、`RippleProps`、`RippleDirectiveValue` 和 `RippleInstance`。样式入口为 `@cedar-design/ui-react/ripple/style`。`Ripple` 在已有 HTML 宿主上添加视觉反馈，可操作项应使用原生交互元素。

### 属性

全局可通过 `Context.enableRipple` 控制是否允许开始新的水波。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `color` | `string` | `-` | 设置随后创建的水波颜色，默认由水波 CSS 变量 `--c-ripple-color` 提供 |
| `disabled` | `boolean` | `false` | 关闭该宿主的视觉效果；原生点击和键盘激活照常触发 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `(ref: (node: HTMLElement \| null) => void) => ReactNode` | 渲染函数，接收用于绑定宿主 HTML 元素的 `ref` 回调 |

### Hook

| Hook | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `useRippleRef` | `<T extends HTMLElement = HTMLElement>(options?: RippleDirectiveValue) => (node: T \| null) => void` | 返回用于 HTML 元素的 `ref` 回调，`options` 支持与 `Ripple` 组件相同的 `color` 和 `disabled` 配置 |

### 实例引用

`Ripple` 不渲染额外包装节点，通过 `children` 渲染函数参数或 `useRippleRef` 返回的回调直接绑定宿主元素。类型 `RippleInstance` 对应 `HTMLElement`。

### 样式变量

| 变量 | 默认值 |
| --- | --- |
| `--c-ripple-color` | `currentColor` |
| `--c-ripple-cubic-bezier` | `cubic-bezier(0.68, 0.01, 0.62, 0.6)` |
| `--c-ripple-expand-duration` | `200ms` |
| `--c-ripple-fade-duration` | `140ms` |
