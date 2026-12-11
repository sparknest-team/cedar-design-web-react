## Col API

Import `Col`, `ColProps`, and `ColInstance` from `@cedar-design/ui-react/col`, and its stylesheet from `@cedar-design/ui-react/col/style`.

### Col Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `span` | `number` | `24` | Column span on a 24-column grid (integer `0–24`). A span of `0` hides the column. |
| `offset` | `number` | - | Leading column offset on the 24-column grid (integer `0–24`). |
| `order` | `number` | - | Visual CSS `order` of the column (integer). |
| `xs` | `number \| { span?: number; offset?: number; order?: number }` | - | `< 576px` breakpoint span or descriptor with `span`, `offset`, and `order`, applied via CSS rules. |
| `sm` | `number \| { span?: number; offset?: number; order?: number }` | - | `>= 576px` breakpoint span or descriptor. |
| `md` | `number \| { span?: number; offset?: number; order?: number }` | - | `>= 768px` breakpoint span or descriptor. |
| `lg` | `number \| { span?: number; offset?: number; order?: number }` | - | `>= 992px` breakpoint span or descriptor. |
| `xl` | `number \| { span?: number; offset?: number; order?: number }` | - | `>= 1200px` breakpoint span or descriptor. |
| `xxl` | `number \| { span?: number; offset?: number; order?: number }` | - | `>= 1600px` breakpoint span or descriptor. |
| `flex` | `number \| string \| 'initial' \| 'auto' \| 'none'` | - | Flex sizing: accepts a non-negative number for a flex ratio, or a CSS length or `flex` shorthand. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content placed inside the column. |

### Ref

`ref` (`ColInstance`, `HTMLDivElement`) points to the column `div` element. Columns inside `Row` receive padding from the row’s current gutter settings.
