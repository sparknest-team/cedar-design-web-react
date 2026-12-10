## 省略 API

从 `@cedar-design/ui-react/ellipsis` 导入 `Ellipsis`、`EllipsisProps` 和 `EllipsisInstance`，从 `@cedar-design/ui-react/ellipsis/style` 导入样式。

### Ellipsis 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `lineClamp` | `number \| string` | - | 多行截断行数，取不小于 `1` 的有限数值；省略时默认单行省略。请为容器提供可用宽度限制。 |
| `expandTrigger` | `'click'` | - | 设为 `'click'` 时支持通过鼠标点击、`Enter` 键或空格键切换展开与收起状态。 |
| `expand` | `boolean` | - | 受控展开状态。 |
| `defaultExpand` | `boolean` | `false` | 非受控初始展开状态。 |
| `tooltip` | `boolean \| Omit<TooltipProps, 'children'>` | `true` | 默认启用完整文本提示气泡；传 `false` 关闭，也可传入 `Tooltip` 配置对象。提示气泡内容依次取 `tooltipContent`、配置中的 `content` 或原有的 `children`。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 需要执行省略截断的文本或行内内容。 |
| `tooltipContent` | `ReactNode` | 自定义提示气泡中展示的内容，优先级高于 `tooltip.content` 与 `children`。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onExpandChange` | `(expanded: boolean) => void` | `expandTrigger="click"` 下用户点击或按键请求切换展开状态时触发，接收请求的目标展开布尔值。 |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 点击省略容器时触发；调用 `event.preventDefault()` 可阻止后续内置展开切换。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | 省略容器按键按下时触发；调用 `event.preventDefault()` 可阻止 `Enter` / 空格键的内置展开切换。 |

### 实例引用

`ref`（类型 `EllipsisInstance`，即 `HTMLDivElement`）指向省略容器根 `div` 元素。
