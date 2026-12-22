## API

Import `Grid`, `GridItem`, and responsive types from `@cedar-design/ui-react/grid`, and the stylesheet from `@cedar-design/ui-react/grid/style`.

Responsive breakpoint objects (`xs`, `sm`, `md`, `lg`, `xl`, `xxl`) read the viewport of the document in which `Grid` is mounted and select the highest matching breakpoint with a configured value. Minimum viewport widths are `0`, `576`, `768`, `992`, `1200`, and `1600px` respectively.

### Grid Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `cols` | Number of columns as a scalar or responsive breakpoint object. | `number \| ResponsiveValue` | `24` |
| `colGap` | Horizontal gap in pixels as a scalar or responsive breakpoint object. | `number \| ResponsiveValue` | `0` |
| `rowGap` | Vertical gap in pixels as a scalar or responsive breakpoint object. | `number \| ResponsiveValue` | `0` |
| `collapsed` | Limits visible items in display order to `collapsedRows` rows; `suffix` items reserve their space in the collapsed layout. | `boolean` | `false` |
| `collapsedRows` | Number of visible rows when `collapsed` is `true`. | `number` | `1` |

### Grid Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `Grid.Item` (`GridItem`) children. |

### Grid Methods

`ref` (`GridInstance`, `HTMLDivElement`) points to the grid container `div` element.

### GridItem Props

Use `Grid.Item` or `GridItem` for individual grid items.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `span` | Column span as a number or responsive breakpoint object; a span of `0` hides the item. | `number \| ResponsiveValue` | `1` |
| `offset` | Leading column offset as a number or responsive breakpoint object. | `number \| ResponsiveValue` | `0` |
| `suffix` | Pins the item as a trailing suffix at the end of the last visible row. | `boolean` | `false` |

### GridItem Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((scope: { overflow: boolean }) => ReactNode)` | Item content, or a render function receiving `{ overflow }` indicating whether any items are hidden by the collapsed layout. |

### GridItem Methods

`ref` (`GridItemInstance`, `HTMLDivElement`) points to the item `div` element.

## Types

```ts
import {
  GridItem,
  Grid,
  type GridInstance,
  type GridItemData,
  type GridItemInstance,
  type GridItemProps,
  type GridProps,
  type ResponsiveValue,
} from '@cedar-design/ui-react'
```

```ts
export type GridInstance = HTMLDivElement
export type GridItemInstance = HTMLDivElement
export type ResponsiveValue = Partial<Record<Breakpoint, number>>
```

## Numeric values and collapse budgeting

Numeric inputs must be finite (`Number.isFinite`). Finite values follow deterministic rounding and clamping rules: `cols` rounds down with a minimum of `1`, `collapsedRows` rounds down with a minimum of `1`, negative gaps (`colGap`, `rowGap`) and negative `offset` clamp to `0`, and non-positive `span` values hide the item. Non-finite or malformed inputs fall back to each prop's default: `cols = 24`, `collapsedRows = 1`, `span = 1`, and gaps/`offset = 0`. Responsive objects accept only the six breakpoints (`xs`, `sm`, `md`, `lg`, `xl`, `xxl`) and keep valid finite entries (`undefined` is treated as omitted); development builds emit runtime prop-validation warnings for invalid inputs.

Collapse budgeting (`collapsed`) follows actual JSX / DOM order. `suffix` items may appear first, in the middle, or last, and budgeting never reorders content nodes in the DOM. Because a `suffix` item occupies the logical end of its row, subsequent ordinary items may wrap to the next row. Ordinary items keep the longest continuous prefix that fits within the budget, while every `suffix` item stays visible. If `suffix` items alone exceed `collapsedRows`, keeping all `suffix` items visible takes precedence over capping total rows. Visual grid placement never changes DOM order, keyboard tab order, or assistive-technology reading order.

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
