## 列 API

从 `@cedar-design/ui-react/col` 导入 `Col`、`ColProps` 和 `ColInstance`，从 `@cedar-design/ui-react/col/style` 导入样式。

### Col 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `span` | `number` | `24` | 在 24 列栅格中占用的列数（`0–24` 的整数）；设为 `0` 时隐藏该列。 |
| `offset` | `number` | - | 栅格逻辑起点侧的偏移列数（`0–24` 的整数）。 |
| `order` | `number` | - | 列的 CSS 视觉排列顺序（整数）。 |
| `xs` | `number \| { span?: number; offset?: number; order?: number }` | - | `< 576px` 断点响应式跨度或包含 `span`、`offset`、`order` 的描述对象，由 CSS 应用对应规则。 |
| `sm` | `number \| { span?: number; offset?: number; order?: number }` | - | `>= 576px` 断点响应式跨度或描述对象。 |
| `md` | `number \| { span?: number; offset?: number; order?: number }` | - | `>= 768px` 断点响应式跨度或描述对象。 |
| `lg` | `number \| { span?: number; offset?: number; order?: number }` | - | `>= 992px` 断点响应式跨度或描述对象。 |
| `xl` | `number \| { span?: number; offset?: number; order?: number }` | - | `>= 1200px` 断点响应式跨度或描述对象。 |
| `xxl` | `number \| { span?: number; offset?: number; order?: number }` | - | `>= 1600px` 断点响应式跨度或描述对象。 |
| `flex` | `number \| string \| 'initial' \| 'auto' \| 'none'` | - | 弹性布局尺寸，支持非负数字表示弹性比例，或传入 CSS 长度及 `flex` 简写。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 栅格列内放置的内容节点。 |

### 实例引用

`ref`（类型 `ColInstance`，即 `HTMLDivElement`）指向栅格列根 `div` 元素。位于 `Row` 内的 `Col` 会根据当前行间距（`gutter`）自动获得相应的内边距。
