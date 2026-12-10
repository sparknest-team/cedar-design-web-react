## Split API

通过 `@cedar-design/ui-react/split` 导入 `Split` 及 `SplitProps`、`SplitInstance`、`splitProps`，并加载 `@cedar-design/ui-react/split/style` 使用组件样式。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `component` | `string` | `'div'` | 根容器渲染的 HTML 标签名。 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 面板分割方向。`'horizontal'` 为左右排列；`'vertical'` 将第一个面板放在第二个面板上方。 |
| `size` | `number \| string` | - | 受控设置首个面板的尺寸，支持比例（`0` 至 `1`）、百分比字符串或像素字符串（如 `'240px'`）。比例或百分比输入在变更时发出比例数字，像素输入发出像素字符串。 |
| `defaultSize` | `number \| string` | `0.5` | 非受控模式下首个面板的初始尺寸，默认比例为 `0.5`。 |
| `min` | `number \| string` | - | 首个面板的最小尺寸限制。支持与 `max`、`size` 混用比例和像素，容器尺寸变化后会重新计算合法边界。 |
| `max` | `number \| string` | - | 首个面板的最大尺寸限制。支持与 `min`、`size` 混用比例和像素，容器尺寸变化后会重新计算合法边界。 |
| `disabled` | `boolean` | `false` | 是否禁用拖拽和键盘调整（禁用时不渲染分隔条）。 |
| `ariaLabel` | `string` | - | 分隔条（`role="separator"`）的可访问名称；省略时使用当前语言环境的默认文案。聚焦分隔条后，方向键每次调整 `10px`，按住 `Shift` 每次调整 `50px`，`Home` 和 `End` 分别移至最小与最大边界。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `first` | `ReactNode` | 第一个面板的 React 内容。 |
| `second` | `ReactNode` | 第二个面板的 React 内容。 |
| `resizeTrigger` | `ReactNode` | 自定义整个拖拽分隔手柄的内容。 |
| `resizeTriggerIcon` | `ReactNode` | 保留默认手柄结构，仅替换分隔条内的图标内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onSizeChange` | `(size: number \| string) => void` | 首个面板尺寸变化时触发。当前尺寸为像素格式时传入像素字符串（如 `'200px'`），为比例或百分比格式时传入比例数值。 |
| `onMoveStart` | `(event: MouseEvent) => void` | 开始拖拽分隔条时触发。 |
| `onMoving` | `(event: MouseEvent) => void` | 拖拽分隔条移动过程中持续触发。 |
| `onMoveEnd` | `(event: MouseEvent) => void` | 拖拽分隔条结束时触发。 |

### 实例引用

`ref`（类型为 `SplitInstance`）指向由 `component` 渲染的根 `HTMLElement` 元素。
