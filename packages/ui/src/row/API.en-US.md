## API

Import `Row`, `RowProps`, `RowGutter`, `RowAlign`, `RowJustify`, and `RowInstance` from `@cedar-design/ui-react/row` and its stylesheet from `@cedar-design/ui-react/row/style`.

### Row Props

Responsive gutter breakpoint keys (`Breakpoint`) apply at `xs` (`0px`), `sm` (`576px`), `md` (`768px`), `lg` (`992px`), `xl` (`1200px`), and `xxl` (`1600px`). `Row` uses its mounting document's viewport width and applies half the resolved gutter on each `Col` edge.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `gutter` | Grid gap in pixels. Accepts a horizontal number, a responsive breakpoint object, or a `[horizontal, vertical]` tuple where each axis can define its own breakpoints | `number \| Partial<Record<Breakpoint, number>> \| [number \| Partial<Record<Breakpoint, number>>, number \| Partial<Record<Breakpoint, number>>]` | `[16, 16]` |
| `justify` | Main-axis alignment (`justify-content`) | `'start' \| 'center' \| 'end' \| 'space-around' \| 'space-between'` | `'start'` |
| `align` | Cross-axis alignment (`align-items`) | `'start' \| 'center' \| 'end' \| 'stretch'` | `'start'` |
| `wrap` | Whether columns are allowed to wrap | `boolean` | `true` |
| `div` | Renders `Row` and its `Col` children as plain `div` elements without grid classes or spacing | `boolean` | `false` |

### Row Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Row content, typically `Col` elements |

### Row Methods

`ref` (`RowInstance`) points to the root `HTMLDivElement`.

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

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
