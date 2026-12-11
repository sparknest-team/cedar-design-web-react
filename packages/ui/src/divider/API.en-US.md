## Divider API

Import `Divider`, `DividerProps`, and `DividerInstance` from `@cedar-design/ui-react/divider`, and its stylesheet from `@cedar-design/ui-react/divider/style`.

### Divider Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Horizontal or vertical divider orientation. |
| `description` | `string` | - | Plain-text divider label; `children` take precedence when provided. |
| `textAlign` | `'start' \| 'center' \| 'end'` | `'center'` | Positions the divider label at `start`, `center`, or `end`. |
| `inset` | `DividerSize` (`ComponentSize \| number \| string \| [Length] \| [Length, Length]`) | - | Inset along the line axis; accepts a size preset, numeric/CSS length, or `[start, end]` pair. |
| `spacing` | `DividerSize` | `'md'` | Spacing perpendicular to the divider; accepts a size preset, numeric/CSS length, or `[start, end]` pair. |
| `type` | `'solid' \| 'dashed' \| 'dotted' \| 'double'` | `'solid'` | Line stroke style. |
| `hairline` | `boolean` | `false` | Uses the theme’s hairline width instead of a custom `thickness`. |
| `thickness` | `number` | - | Custom stroke thickness in pixels (finite number `>= 1`, used when `hairline` is `false`). |
| `color` | `string` | - | Custom divider stroke color. |
| `opacity` | `number` | - | Custom divider opacity (`0–1`). |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom label content rendered inside the divider; takes precedence over `description`. |

### Ref

`ref` (`DividerInstance`, `HTMLDivElement`) points to the root `div` element.
