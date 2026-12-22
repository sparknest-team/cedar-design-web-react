## API

从 `@cedar-design/ui-react/col` 导入 `Col`、`ColProps` 和 `ColInstance`，从 `@cedar-design/ui-react/col/style` 导入样式。

### Col Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `span` | 在 24 列栅格中占用的列数（`0–24` 的整数）；设为 `0` 时隐藏该列。 | `number` | `24` |
| `offset` | 栅格逻辑起点侧的偏移列数（`0–24` 的整数）。 | `number` | - |
| `order` | 列的 CSS 视觉排列顺序（整数）。 | `number` | - |
| `xs` | `< 576px` 断点响应式跨度或包含 `span`、`offset`、`order` 的描述对象，由 CSS 应用对应规则。 | `number \| { span?: number; offset?: number; order?: number }` | - |
| `sm` | `>= 576px` 断点响应式跨度或描述对象。 | `number \| { span?: number; offset?: number; order?: number }` | - |
| `md` | `>= 768px` 断点响应式跨度或描述对象。 | `number \| { span?: number; offset?: number; order?: number }` | - |
| `lg` | `>= 992px` 断点响应式跨度或描述对象。 | `number \| { span?: number; offset?: number; order?: number }` | - |
| `xl` | `>= 1200px` 断点响应式跨度或描述对象。 | `number \| { span?: number; offset?: number; order?: number }` | - |
| `xxl` | `>= 1600px` 断点响应式跨度或描述对象。 | `number \| { span?: number; offset?: number; order?: number }` | - |
| `flex` | 弹性布局尺寸，支持非负数字表示弹性比例，或传入 CSS 长度及 `flex` 简写。 | `number \| string \| 'initial' \| 'auto' \| 'none'` | - |

### Col Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 栅格列内放置的内容节点。 |

### Col Methods

`ref`（类型 `ColInstance`，即 `HTMLDivElement`）指向栅格列根 `div` 元素。位于 `Row` 内的 `Col` 会根据当前行间距（`gutter`）自动获得相应的内边距。

## Types

```ts
import {
  Col,
  type ColBreakpoint,
  type ColFlex,
  type ColInstance,
  type ColProps,
  type ColSizeDescriptor,
} from '@cedar-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
