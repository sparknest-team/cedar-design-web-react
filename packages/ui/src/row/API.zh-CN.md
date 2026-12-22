## API

从 `@cedar-design/ui-react/row` 导入 `Row`、`RowProps`、`RowGutter`、`RowAlign`、`RowJustify` 和 `RowInstance`，从 `@cedar-design/ui-react/row/style` 导入样式。

### Row Props

响应式间距对象的断点 `Breakpoint` 依次为 `xs`（`0px`）、`sm`（`576px`）、`md`（`768px`）、`lg`（`992px`）、`xl`（`1200px`）和 `xxl`（`1600px`）。`Row` 使用挂载文档的视口宽度解析响应式间距，并在每个 `Col` 对应的两侧各分配一半间距。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `gutter` | 栅格像素间距。支持水平数值、响应式对象，或 `[水平, 垂直]` 二元组（两轴可分别配置断点；传单一数值或对象时仅作用于水平间距） | `number \| Partial<Record<Breakpoint, number>> \| [number \| Partial<Record<Breakpoint, number>>, number \| Partial<Record<Breakpoint, number>>]` | `[16, 16]` |
| `justify` | 主轴（水平）对齐方式 | `'start' \| 'center' \| 'end' \| 'space-around' \| 'space-between'` | `'start'` |
| `align` | 交叉轴（垂直）对齐方式 | `'start' \| 'center' \| 'end' \| 'stretch'` | `'start'` |
| `wrap` | 控制内部列是否允许换行 | `boolean` | `true` |
| `div` | 启用后 `Row` 和内部 `Col` 仅以普通 `div` 渲染，不使用栅格类名与栅格间距 | `boolean` | `false` |

### Row Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 行内子元素，通常使用 `Col` 作为子项 |

### Row Methods

`ref`（类型 `RowInstance`）指向根 `HTMLDivElement`。

## Types

```ts
import {
  Row,
  type RowAlign,
  type RowGutter,
  type RowInstance,
  type RowJustify,
  type RowProps,
} from '@cedar-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
