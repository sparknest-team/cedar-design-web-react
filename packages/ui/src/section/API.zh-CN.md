## 内容分区 API

从 `@cedar-design/ui-react/section` 导入 `Section`、`SectionProps` 和 `SectionInstance`，从 `@cedar-design/ui-react/section/style` 导入样式。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 分区根元素的标识。未传入时自动生成，并用于关联标题（`aria-labelledby`）和描述（`aria-describedby`）的无障碍名称与说明。 |
| `headingLevel` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `4` | 标题层级，对应渲染 `h1` 至 `h6` 元素。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 分区尺寸。 |
| `variant` | `'heading-line' \| 'plain' \| 'tonal' \| 'outline'` | `'heading-line'` | 分区外观变体。 |
| `status` | `'default' \| 'info' \| 'success' \| 'warning' \| 'danger'` | - | 分区语义状态。 |
| `showMarker` | `boolean` | `false` | 是否显示强调标记。 |
| `markerPlacement` | `'title' \| 'section'` | `'title'` | 标记显示位置，可在标题旁（`'title'`）或整个分区边缘（`'section'`）显示。 |

放在行内 `Form` 中时，分区正文内容会保留行内字段布局。

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 分区标题内容。有内容时作为分区的无障碍名称（`aria-labelledby`）关联到根元素。 |
| `description` | `ReactNode` | 分区描述内容。有内容时作为分区的无障碍说明（`aria-describedby`）关联到根元素。 |
| `extra` | `ReactNode` | 标题区右侧的附加操作或补充内容。 |
| `children` | `ReactNode` | 分区正文内容。 |

### 实例引用

`ref`（类型为 `SectionInstance`）指向原生的 `<section>`（`HTMLElement`）根元素。
