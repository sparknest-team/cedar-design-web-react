## Row API

Import `Row`, `RowProps`, `RowGutter`, `RowAlign`, `RowJustify`, and `RowInstance` from `@cedar-design/ui-react/row` and its stylesheet from `@cedar-design/ui-react/row/style`.

### Props

Responsive gutter breakpoint keys (`Breakpoint`) apply at `xs` (`0px`), `sm` (`576px`), `md` (`768px`), `lg` (`992px`), `xl` (`1200px`), and `xxl` (`1600px`). `Row` uses its mounting document's viewport width and applies half the resolved gutter on each `Col` edge.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `gutter` | `number \| Partial<Record<Breakpoint, number>> \| [number \| Partial<Record<Breakpoint, number>>, number \| Partial<Record<Breakpoint, number>>]` | `[16, 16]` | Grid gap in pixels. Accepts a horizontal number, a responsive breakpoint object, or a `[horizontal, vertical]` tuple where each axis can define its own breakpoints |
| `justify` | `'start' \| 'center' \| 'end' \| 'space-around' \| 'space-between'` | `'start'` | Main-axis alignment (`justify-content`) |
| `align` | `'start' \| 'center' \| 'end' \| 'stretch'` | `'start'` | Cross-axis alignment (`align-items`) |
| `wrap` | `boolean` | `true` | Whether columns are allowed to wrap |
| `div` | `boolean` | `false` | Renders `Row` and its `Col` children as plain `div` elements without grid classes or spacing |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Row content, typically `Col` elements |

### Ref

`ref` (`RowInstance`) points to the root `HTMLDivElement`.
