## 间距 API

从 `@cedar-design/ui-react/space` 导入 `Space`、`SpaceProps` 和 `SpaceInstance`，从 `@cedar-design/ui-react/space/style` 导入样式。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number \| string \| [number \| string, number \| string]` | `'md'` | 间距大小。可使用预设尺寸、非负像素数字、CSS 长度，或按 `[行间距, 列间距]` 传入二元组。无效值会回退为 `'md'` 并在开发环境发出警告。 |
| `direction` | `'row' \| 'column'` | `'row'` | 排列方向，按行（`'row'`）或按列（`'column'`）布置。横向排列的起点遵循原生阅读方向（LTR / RTL）。 |
| `align` | `'flex-start' \| 'flex-end' \| 'center' \| 'baseline' \| 'stretch'` | - | 交叉轴对齐方式。省略时，`direction="row"` 默认取 `'center'`，`direction="column"` 默认取 `'stretch'`。 |
| `justify` | `'flex-start' \| 'flex-end' \| 'center' \| 'space-around' \| 'space-between' \| 'space-evenly'` | `'flex-start'` | 主轴对齐方式。 |
| `wrap` | `boolean` | `false` | 是否允许子项自动换行。 |
| `block` | `boolean` | `true` | 是否使用块级弹性容器布局；设为 `false` 时使用行内布局。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `split` | `ReactNode` | 在相邻有效子项之间插入的分隔内容；最后一项之后不会插入尾部分隔符。 |
| `children` | `ReactNode` | 需要排列的子项内容（会自动展开 `Fragment` 并忽略纯空白字符串）。 |

### 实例引用

`ref`（类型为 `SpaceInstance`）指向原生的间距容器 `HTMLDivElement` 元素。
