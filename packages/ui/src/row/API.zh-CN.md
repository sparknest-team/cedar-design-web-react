## Row API

从 `@cedar-design/ui-react/row` 导入 `Row`、`RowProps`、`RowGutter`、`RowAlign`、`RowJustify` 和 `RowInstance`，从 `@cedar-design/ui-react/row/style` 导入样式。

### 属性

响应式间距对象的断点 `Breakpoint` 依次为 `xs`（`0px`）、`sm`（`576px`）、`md`（`768px`）、`lg`（`992px`）、`xl`（`1200px`）和 `xxl`（`1600px`）。`Row` 使用挂载文档的视口宽度解析响应式间距，并在每个 `Col` 对应的两侧各分配一半间距。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `gutter` | `number \| Partial<Record<Breakpoint, number>> \| [number \| Partial<Record<Breakpoint, number>>, number \| Partial<Record<Breakpoint, number>>]` | `[16, 16]` | 栅格像素间距。支持水平数值、响应式对象，或 `[水平, 垂直]` 二元组（两轴可分别配置断点；传单一数值或对象时仅作用于水平间距） |
| `justify` | `'start' \| 'center' \| 'end' \| 'space-around' \| 'space-between'` | `'start'` | 主轴（水平）对齐方式 |
| `align` | `'start' \| 'center' \| 'end' \| 'stretch'` | `'start'` | 交叉轴（垂直）对齐方式 |
| `wrap` | `boolean` | `true` | 控制内部列是否允许换行 |
| `div` | `boolean` | `false` | 启用后 `Row` 和内部 `Col` 仅以普通 `div` 渲染，不使用栅格类名与栅格间距 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 行内子元素，通常使用 `Col` 作为子项 |

### 实例引用

`ref`（类型 `RowInstance`）指向根 `HTMLDivElement`。
