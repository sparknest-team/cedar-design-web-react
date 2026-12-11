## 分隔线 API

从 `@cedar-design/ui-react/divider` 导入 `Divider`、`DividerProps` 和 `DividerInstance`，从 `@cedar-design/ui-react/divider/style` 导入样式。

### Divider 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 分隔线方向（横向或纵向）。 |
| `description` | `string` | - | 纯文本分隔说明文字；同时传入有效 `children` 时以 `children` 优先。 |
| `textAlign` | `'start' \| 'center' \| 'end'` | `'center'` | 分隔说明文字或节点沿线方向的对齐位置。 |
| `inset` | `DividerSize`（`ComponentSize \| number \| string \| [Length] \| [Length, Length]`） | - | 沿分隔线方向的起止内缩距离，支持尺寸预设名、数字、CSS 长度或起止边二元组。 |
| `spacing` | `DividerSize` | `'md'` | 分隔线两侧的外边距间距，支持尺寸预设名、数字、CSS 长度或起止边二元组。 |
| `type` | `'solid' \| 'dashed' \| 'dotted' \| 'double'` | `'solid'` | 分隔线线条样式。 |
| `hairline` | `boolean` | `false` | 是否启用主题细线模式；开启后以主题细线宽度为准，忽略自定义 `thickness`。 |
| `thickness` | `number` | - | 自定义线条粗细（不小于 `1` 的有限像素数值，`hairline` 未开启时生效）。 |
| `color` | `string` | - | 自定义分隔线颜色。 |
| `opacity` | `number` | - | 自定义分隔线不透明度（`0–1`）。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 嵌入分隔线中的自定义标签内容，优先级高于 `description`。 |

### 实例引用

`ref`（类型 `DividerInstance`，即 `HTMLDivElement`）指向分隔线根 `div` 元素。
