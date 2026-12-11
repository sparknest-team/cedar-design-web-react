## Space API

Import `Space`, `SpaceProps`, and `SpaceInstance` from `@cedar-design/ui-react/space` and its stylesheet from `@cedar-design/ui-react/space/style`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number \| string \| [number \| string, number \| string]` | `'md'` | Gap size. Accepts a named preset, a non-negative pixel number, a CSS length, or a `[rowGap, columnGap]` pair. Invalid values fall back to `'md'` and emit a warning in development. |
| `direction` | `'row' \| 'column'` | `'row'` | Layout direction, arranging items in a row or column. Native reading direction (LTR / RTL) determines where a horizontal row starts. |
| `align` | `'flex-start' \| 'flex-end' \| 'center' \| 'baseline' \| 'stretch'` | - | Cross-axis alignment. When omitted, defaults to `'center'` when `direction` is `'row'` and `'stretch'` when `direction` is `'column'`. |
| `justify` | `'flex-start' \| 'flex-end' \| 'center' \| 'space-around' \| 'space-between' \| 'space-evenly'` | `'flex-start'` | Main-axis alignment. |
| `wrap` | `boolean` | `false` | Whether items can wrap onto multiple lines. |
| `block` | `boolean` | `true` | Whether to use block-level flex layout (`false` uses inline layout). |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `split` | `ReactNode` | Separator content inserted between adjacent items. The last item has no trailing separator. |
| `children` | `ReactNode` | Grouped items to arrange (`Fragment` nodes are flattened and whitespace-only strings are skipped). |

### Ref

`ref` (`SpaceInstance`) points to the native wrapper `HTMLDivElement` element.
