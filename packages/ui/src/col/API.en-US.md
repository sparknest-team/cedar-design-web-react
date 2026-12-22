## API

Import `Col`, `ColProps`, and `ColInstance` from `@cedar-design/ui-react/col`, and its stylesheet from `@cedar-design/ui-react/col/style`.

### Col Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `span` | Column span on a 24-column grid (integer `0–24`). A span of `0` hides the column. | `number` | `24` |
| `offset` | Leading column offset on the 24-column grid (integer `0–24`). | `number` | - |
| `order` | Visual CSS `order` of the column (integer). | `number` | - |
| `xs` | `< 576px` breakpoint span or descriptor with `span`, `offset`, and `order`, applied via CSS rules. | `number \| { span?: number; offset?: number; order?: number }` | - |
| `sm` | `>= 576px` breakpoint span or descriptor. | `number \| { span?: number; offset?: number; order?: number }` | - |
| `md` | `>= 768px` breakpoint span or descriptor. | `number \| { span?: number; offset?: number; order?: number }` | - |
| `lg` | `>= 992px` breakpoint span or descriptor. | `number \| { span?: number; offset?: number; order?: number }` | - |
| `xl` | `>= 1200px` breakpoint span or descriptor. | `number \| { span?: number; offset?: number; order?: number }` | - |
| `xxl` | `>= 1600px` breakpoint span or descriptor. | `number \| { span?: number; offset?: number; order?: number }` | - |
| `flex` | Flex sizing: accepts a non-negative number for a flex ratio, or a CSS length or `flex` shorthand. | `number \| string \| 'initial' \| 'auto' \| 'none'` | - |

### Col Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content placed inside the column. |

### Col Methods

`ref` (`ColInstance`, `HTMLDivElement`) points to the column `div` element. Columns inside `Row` receive padding from the row’s current gutter settings.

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

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
