## Grid API

Import `Grid`, `GridItem`, and responsive types from `@cedar-design/ui-react/grid`, and the stylesheet from `@cedar-design/ui-react/grid/style`.

Responsive breakpoint objects (`xs`, `sm`, `md`, `lg`, `xl`, `xxl`) read the viewport of the document in which `Grid` is mounted and select the highest matching breakpoint with a configured value. Minimum viewport widths are `0`, `576`, `768`, `992`, `1200`, and `1600px` respectively.

### Grid Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `cols` | `number \| ResponsiveValue` | `24` | Number of columns as a scalar or responsive breakpoint object. |
| `colGap` | `number \| ResponsiveValue` | `0` | Horizontal gap in pixels as a scalar or responsive breakpoint object. |
| `rowGap` | `number \| ResponsiveValue` | `0` | Vertical gap in pixels as a scalar or responsive breakpoint object. |
| `collapsed` | `boolean` | `false` | Limits visible items in display order to `collapsedRows` rows; `suffix` items reserve their space in the collapsed layout. |
| `collapsedRows` | `number` | `1` | Number of visible rows when `collapsed` is `true`. |

### Grid Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `Grid.Item` (`GridItem`) children. |

### Grid Ref

`ref` (`GridInstance`, `HTMLDivElement`) points to the grid container `div` element.

### GridItem Props

Use `Grid.Item` or `GridItem` for individual grid items.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `span` | `number \| ResponsiveValue` | `1` | Column span as a number or responsive breakpoint object; a span of `0` hides the item. |
| `offset` | `number \| ResponsiveValue` | `0` | Leading column offset as a number or responsive breakpoint object. |
| `suffix` | `boolean` | `false` | Pins the item as a trailing suffix at the end of the last visible row. |

### GridItem Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((scope: { overflow: boolean }) => ReactNode)` | Item content, or a render function receiving `{ overflow }` indicating whether any items are hidden by the collapsed layout. |

### GridItem Ref

`ref` (`GridItemInstance`, `HTMLDivElement`) points to the item `div` element.
