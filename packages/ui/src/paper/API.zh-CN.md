# Paper API

`Paper` 用原生 `div` 承载内容，并透传其余根节点属性。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `bordered` | `boolean` | `false` | 单独控制是否显示边框，与阴影相互独立。 |
| `elevation` | `boolean \| number` | `false` | 阴影等级；`true` 对应第 2 级，数值四舍五入后限制在 `0`–`24` 级。 |
| `width` | `number \| string` | `-` | 表面宽度。支持 CSS 长度和表达式；非负数字或数字字符串按像素（`px`）处理，可用行内 `style` 覆盖。 |
| `height` | `number \| string` | `-` | 表面高度。支持 CSS 长度和表达式；非负数字或数字字符串按像素（`px`）处理，可用行内 `style` 覆盖。 |
| `radius` | `number \| string` | `-` | 表面圆角。支持 CSS 长度和表达式；非负数字或数字字符串按像素（`px`）处理，可用行内 `style` 覆盖。 |
| `round` | `boolean` | `false` | 将圆角设为 `50%`，等宽等高时呈圆形；显式设置的 `radius` 优先。 |
| `inline` | `boolean` | `false` | 使用 `inline-flex` 排列。 |
| `ripple` | `boolean` | `false` | 启用表面交互水波反馈（不会自动赋予按钮语义）。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 放置表面内容。需要键盘操作时，应在表面内放置原生按钮。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `MouseEventHandler<HTMLDivElement>` | 表面或其 DOM 后代被点击时触发，接收 React 鼠标事件。 |

### 实例引用

`ref`（`PaperInstance`）指向根节点的 `HTMLDivElement`。
