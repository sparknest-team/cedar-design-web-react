## Segmented API

可从 `@cedar-design/ui-react` 或 `@cedar-design/ui-react/segmented` 导入 `Segmented` 及公开类型 `SegmentedProps`、`SegmentedOption`、`SegmentedValue`、`SegmentedInstance`。按需加载样式时导入 `@cedar-design/ui-react/segmented/style`。

### Segmented 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `SegmentedValue` (`string \| number`) | - | 受控选中值，支持字符串或数字。 |
| `defaultValue` | `SegmentedValue` (`string \| number`) | - | 非受控模式的初始选中值。 |
| `options` | `ReadonlyArray<SegmentedValue \| SegmentedOption>` | `[]` | 由基础值或选项对象组成的只读数组。同类型同值的重复选项保留首个；数字和字符串保持各自独立类型，可作为不同选项共存。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 控件尺寸。省略时依次回退至表单尺寸、`ConfigProvider` 尺寸，最终默认为 `'md'`。 |
| `disabled` | `boolean` | - | 禁用整个分段组。省略时继承表单设置。 |
| `readOnly` | `boolean` | - | 保持分段组可聚焦并阻止修改选择。省略时继承表单设置。 |
| `block` | `boolean` | `false` | 是否填满可用宽度。 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 控制横向或纵向排列。 |
| `name` | `string` | - | 原生单选组名称。省略时每组自动生成 SSR 稳定的名称。`FormData` 会将选中项的值作为字符串读取。 |

### Segmented 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderLabel` | `(scope: { data: SegmentedOption }) => ReactNode` | 自定义选项标签渲染函数，优先级高于选项对象上的 `label` 字段。纯图标选项需提供可访问名称。 |

### Segmented 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: SegmentedValue) => void` | 报告原生单选项提出的新值，保留原始模型类型（`string` 或 `number`）。 |
| `onChange` | `(value: SegmentedValue, event: Event) => void` | 在值提议（`onValueChange`）之后执行，并同时接收原生变更事件。受控调用方可以选择保留之前的值。 |

### Segmented 实例引用

`ref`（类型为 `SegmentedInstance`）指向原生的 `radiogroup` 容器 `HTMLDivElement` 元素。

### SegmentedOption 属性

`SegmentedOption` 支持任意自定义业务元数据字段（`[key: PropertyKey]: unknown`），均可在标签渲染函数中读取。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `SegmentedValue` (`string \| number`) | - | 用于选中匹配及变更通知的字符串或数字值。 |
| `label` | `ReactNode \| (() => ReactNode)` | - | 选项展示内容或返回该内容的函数。省略时默认显示 `value` 的字符串文本。 |
| `disabled` | `boolean` | `false` | 禁用单个选项。其他业务元数据仍可通过 `renderLabel` 读取。 |

### CSS 变量

按尺寸区分的变量可将末尾替换为 `xs`、`sm`、`md`、`lg` 或 `xl`（例如 `--c-segmented-height-md`）。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `--c-segmented-bg` | `string` | - | 分段组容器背景色。 |
| `--c-segmented-padding` | `string` | - | 分段组容器内边距。 |
| `--c-segmented-border-radius` | `string` | - | 分段组容器圆角。 |
| `--c-segmented-item-border-radius` | `string` | - | 单个选项圆角。 |
| `--c-segmented-label-gap` | `string` | - | 选项标签内容间距。 |
| `--c-segmented-item-color` | `string` | - | 默认状态下选项文字颜色。 |
| `--c-segmented-item-color-hover` | `string` | - | 悬停状态下选项文字颜色。 |
| `--c-segmented-item-color-selected` | `string` | - | 选中状态下选项文字颜色。 |
| `--c-segmented-item-disabled-color` | `string` | - | 禁用状态下选项文字颜色。 |
| `--c-segmented-item-bg-hover` | `string` | - | 悬停状态下选项背景色。 |
| `--c-segmented-item-bg-selected` | `string` | - | 选中状态下选项背景色。 |
| `--c-segmented-item-font-weight-selected` | `string` | - | 选中状态下选项字重。 |
| `--c-segmented-shadow-selected` | `string` | - | 选中状态下选项阴影。 |
| `--c-segmented-font-size-xs` | `string` | - | `xs` 尺寸字号（另有 `sm`、`md`、`lg`、`xl` 同系变量）。 |
| `--c-segmented-height-xs` | `string` | - | `xs` 尺寸高度（另有 `sm`、`md`、`lg`、`xl` 同系变量）。 |
| `--c-segmented-item-padding-xs` | `string` | - | `xs` 尺寸选项内边距（另有 `sm`、`md`、`lg`、`xl` 同系变量）。 |
