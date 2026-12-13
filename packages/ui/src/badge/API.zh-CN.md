## 徽标 API

从 `@cedar-design/ui-react/badge` 导入 `Badge`、`BadgeProps` 和 `BadgeInstance`，从 `@cedar-design/ui-react/badge/style` 导入样式。

### Badge 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `content` | `string \| number` | - | 角标显示的数字或文本；省略 `content` 时默认显示圆点。 |
| `dot` | `boolean` | `false` | 是否强制以圆点样式展示角标（省略 `content` 时同样默认显示圆点）。 |
| `max` | `number` | `99` | 数字角标封顶上限；`content` 为数值且超过 `max` 时显示 `{max}+`，设为 `0` 时不设上限。 |
| `show` | `boolean` | `true` | 控制角标指示器是否可见。 |
| `showZero` | `boolean` | `false` | 当 `content` 为数字 `0` 时是否仍然显示角标。 |
| `description` | `string` | - | 未传入 `children` 时作为宿主展示的纯文本描述内容。 |
| `mode` | `'floating' \| 'inline'` | `'floating'` | 角标排布模式（悬浮或行内）；无宿主内容单独使用时自动采用行内布局。 |
| `position` | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left' \| 'left' \| 'right'` | `'top-right'` | 悬浮角标（`mode="floating"`）相对于宿主的方位。 |
| `inlinePosition` | `'start' \| 'end'` | `'end'` | 行内角标（`mode="inline"`）在宿主前后的阅读方向位置。 |
| `offsetX` | `number` | `0` | 悬浮角标的水平偏移像素值（仅悬浮模式生效）。 |
| `offsetY` | `number` | `0` | 角标的垂直偏移像素值。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 角标尺寸。 |
| `status` | `'default' \| 'primary' \| 'secondary' \| 'info' \| 'success' \| 'warning' \| 'danger' \| 'accent'` | `'danger'` | 角标语义状态色。 |
| `variant` | `'default' \| 'outline' \| 'tonal'` | `'default'` | 角标视觉变体。 |
| `color` | `string` | - | 自定义角标背景色（`outline` 变体下作为边框色及回退文字色，`tonal` 变体下自动派生半透明浅底与文字色）。 |
| `textColor` | `string` | - | 自定义角标文字颜色。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `badgeContent` | `ReactNode` | 自定义角标指示器节点内容，替换默认的圆点或数值胶囊。 |
| `children` | `ReactNode` | 徽标挂载的主体宿主节点，优先级高于 `description`；未传 `children` 且无 `description` 时徽标按独立行内模式展示。 |

### 实例引用

`ref`（类型 `BadgeInstance`，即 `HTMLSpanElement`）指向徽标外层根 `span` 元素。
