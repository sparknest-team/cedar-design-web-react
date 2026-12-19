## 描述列表 API

从 `@cedar-design/ui-react/descriptions` 导入 `Descriptions`、`DescriptionsItem` 及相关类型，从 `@cedar-design/ui-react/descriptions/style` 导入样式。

### Descriptions 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data` | `readonly DescriptionsData[]` | `[]` | 包含 `label`、`value` 和可选 `span` 的描述记录数组；也可改用 `DescriptionsItem` 子节点声明。 |
| `column` | `number \| ResponsiveValue` | `3` | 单行展示的固定列数或断点对象；响应式列数按组件所属文档的视口宽度计算。 |
| `layout` | `'horizontal' \| 'vertical' \| 'inline-horizontal' \| 'inline-vertical' \| 'inline-auto'` | `'horizontal'` | 标签与值的排列布局方式。 |
| `tableLayout` | `'auto' \| 'fixed'` | `'auto'` | 底层表格的 `table-layout` 列宽计算策略。 |
| `align` | `'left' \| 'right' \| 'center' \| { label?: 'left' \| 'right' \| 'center'; value?: 'left' \| 'right' \| 'center' }` | `'left'` | 标签和值的文本对齐方式，可统一设置也可分别指定。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | 描述列表密度尺寸。 |
| `bordered` | `boolean` | `false` | 是否展示带边框的表格样式。 |
| `labelStyle` | `CSSProperties` | - | 标签单元格自定义样式。 |
| `valueStyle` | `CSSProperties` | - | 值单元格自定义样式。 |
| `aria-label` | `string` | - | 为描述表格提供原生可访问名称。 |
| `aria-labelledby` | `string` | - | 关联外部标题元素 ID 为描述表格命名。 |
| `ariaLabel` | `string` | - | 可访问名称的驼峰属性别名。 |

### Descriptions 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 描述列表顶部标题内容，同时可用于自动关联表格的可访问名称。 |
| `children` | `ReactNode` | 子级 `DescriptionsItem`（`Descriptions.DescriptionsItem`）节点列表。 |
| `renderLabel` | `(scope: { index: number; data: DescriptionsData; label: ReactNode \| (() => ReactNode) }) => ReactNode` | 使用 `data` 配置时自定义每条记录的标签渲染。 |
| `renderValue` | `(scope: { index: number; data: DescriptionsData; value: ReactNode \| (() => ReactNode) }) => ReactNode` | 使用 `data` 配置时自定义每条记录的值渲染。 |

### Descriptions 实例引用

`ref`（类型 `DescriptionsInstance`，即 `HTMLDivElement`）指向描述列表外层根 `div` 元素。

### DescriptionsItem 属性

可通过 `DescriptionsItem` 或 `Descriptions.DescriptionsItem` 声明描述子项。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `span` | `number` | `1` | 当前描述项占用的栅格列数（正整数）。 |

### DescriptionsItem 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `label` | `ReactNode \| (() => ReactNode)` | 当前描述项的标签内容或渲染函数。 |
| `children` | `ReactNode` | 当前描述项的值内容节点。 |
