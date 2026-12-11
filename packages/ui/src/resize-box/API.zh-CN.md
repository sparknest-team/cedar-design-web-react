## ResizeBox API

从 `@cedar-design/ui-react/resize-box` 导入 `ResizeBox`、`ResizeBoxProps`、`ResizeBoxDirection` 和 `ResizeBoxInstance`。样式入口为 `@cedar-design/ui-react/resize-box/style`。

### 属性

手柄获焦时，按方向键以 `10px` 步长调整，按住 `Shift` 配合方向键（或 `PageUp` / `PageDown`）时步长为 `50px`，按 `Home` 设为 `0`。手柄使用 `spinbutton` 语义并提供当前数值。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `width` | `number` | `-` | 用 CSS 像素受控设置宽度（非负有限数值），需配合回调应用请求的值；省略时该轴尺寸由组件内部调整 |
| `height` | `number` | `-` | 用 CSS 像素受控设置高度（非负有限数值），需配合回调应用请求的值；省略时该轴尺寸由组件内部调整 |
| `component` | `string` | `'div'` | 根元素标签名 |
| `directions` | `ResizeBoxDirection[]` | `['right']` | 启用的物理拖动边（可选 `'left' \| 'right' \| 'top' \| 'bottom'`）；传入空数组时隐藏所有手柄 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 容器内部内容 |
| `resizeTrigger` | `(direction: ResizeBoxDirection) => ReactNode` | 定制每个拖动手柄的完整内容，函数接收当前物理拖动边 |
| `resizeTriggerIcon` | `(direction: ResizeBoxDirection) => ReactNode` | 定制默认手柄中的图标内容，函数接收当前物理拖动边（未提供 `resizeTrigger` 时生效） |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onWidthChange` | `(width: number) => void` | 接收拖动或键盘操作请求的宽度（单位 `px`） |
| `onHeightChange` | `(height: number) => void` | 接收拖动或键盘操作请求的高度（单位 `px`） |
| `onMovingStart` | `(event: MouseEvent) => void` | 开始拖动调整尺寸时触发 |
| `onMoving` | `(size: { width: number; height: number }, event: MouseEvent) => void` | 拖动期间持续报告当前请求的宽高与原生鼠标事件 |
| `onMovingEnd` | `(event: MouseEvent) => void` | 拖动结束或取消时触发 |

### 实例引用

`ref`（类型 `ResizeBoxInstance`）指向根 `HTMLElement`。
