## ProgressGroup API

Import `ProgressGroup`, `ProgressGroupProps`, `ProgressGroupItem`, and `ProgressGroupInstance` from `@cedar-design/ui-react/progress-group`. The stylesheet is `@cedar-design/ui-react/progress-group/style`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly ProgressGroupItem[]` | `[]` | Segment records. Each `ProgressGroupItem` can supply `label`, `value`, `color`, `icon`, `slot`, `class`, and `tip`. Visual segment drawing is clipped to `max` capacity while item descriptions retain their logical values |
| `max` | `number` | `100` | Total capacity limit (falls back to `100` when not a finite positive number) |
| `mode` | `'line' \| 'circle'` | `'line'` | Display mode: line bar or circle |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Line orientation when `mode` is `'line'` |
| `size` | `ComponentSize` | `'md'` | Size of the progress group |
| `circleSize` | `number \| string` | `120` | Diameter in circle mode |
| `strokeWidth` | `number` | `8` | Circle stroke width (clamped between `1` and `48`) |
| `color` | `string` | `-` | Default group color; individual item `color` values override the group color |
| `showText` | `boolean` | `false` | Whether to display the summary text; the summary percentage is capped at `100` |
| `tooltip` | `boolean` | `true` | Whether visible segments show a tooltip on hover or focus; pressing `Escape` dismisses it |
| `ariaLabel` | `string` | `-` | Accessible name for the progress group (`role="group"`). Native `aria-label` and `aria-labelledby` are also forwarded. Segments use their respective item `label` |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderText` | `(scope: { percent: number; value: number; max: number }) => ReactNode` | Custom summary renderer receiving `percent`, `value`, and `max`. The summary `percent` is capped at `100` |
| `renderTooltip` | `(scope: { item: VisibleSegment; index: number; percent: number }) => ReactNode` | Custom tooltip renderer for the active visible segment. Receives `item`, `index`, and `percent`, where `item` also includes `displayPercent` and `offset` |
| `slots` | `Readonly<Record<string, ((scope: { item: NormalizedItem; index: number; percent: number }) => ReactNode) \| undefined>>` | Render functions for a whole legend item or its `-leading`, `-label`, and `-trailing` parts. Uses `item` as the default slot name, or a custom name specified via the item's `slot` field |

### Ref

`ref` (`ProgressGroupInstance`) points to the root `HTMLDivElement`.
