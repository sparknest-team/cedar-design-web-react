## Timeline API

Import `Timeline` and `TimelineItem` (or use `Timeline.Item`) from `@cedar-design/ui-react/timeline` and its stylesheet from `@cedar-design/ui-react/timeline/style`.

### Timeline Props

`Timeline` also accepts native `HTMLAttributes<HTMLDivElement>` attributes on its root container.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Set vertical or horizontal timeline orientation. |
| `mode` | `'left' \| 'right' \| 'top' \| 'bottom' \| 'alternate'` | `'left'` | Place item content on one side of the axis or alternate sides (`TimelineMode`). |
| `reverse` | `boolean` | `false` | Visually reverse the timeline order and update last-item line calculation accordingly. |
| `labelPosition` | `'same' \| 'relative'` | `'same'` | Choose `'same'` (grouped with content) or `'relative'` (opposite side of the axis, `TimelineLabelPosition`). |
| `pending` | `boolean \| string` | `false` | Append a trailing pending item with a dashed line; when a string is passed, it is rendered as the default pending text. |

### Timeline Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Timeline items, typically `Timeline.Item` (`TimelineItem`); `Fragment` wrappers are flattened when indexing items. |
| `pendingContent` | `ReactNode` | Custom content for the pending item; supplying non-empty content appends the pending item automatically and takes precedence over a `pending` string. |
| `dot` | `ReactNode` | Custom dot element for the pending item, replacing the default loading spinner. |

### Timeline Ref

`Timeline` forwards `ref` (`TimelineInstance`) to the root `HTMLDivElement` (`role="list"`).

### Timeline.Item Props

`Timeline.Item` (also exported as `TimelineItem`) accepts native `HTMLAttributes<HTMLDivElement>` attributes on the item element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `dotColor` | `string` | `-` | Custom dot color (sets `backgroundColor` when `dotType` is `'solid'` and `borderColor` when `'hollow'`). |
| `dotType` | `'solid' \| 'hollow'` | `'solid'` | Dot appearance (`TimelineDotType`). |
| `lineColor` | `string` | `-` | Custom color for the item's connecting line. |
| `lineType` | `'solid' \| 'dashed' \| 'dotted'` | `'solid'` | Connecting line style (`TimelineLineType`). |
| `contentPlacement` | `'left' \| 'right' \| 'top' \| 'bottom'` | `-` | Override the content side of an individual item in `alternate` mode; use `'left'` or `'right'` for vertical timelines, and `'top'` or `'bottom'` for horizontal timelines (`TimelineItemContentPlacement`). |

### Timeline.Item Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Event content of the timeline item. |
| `label` | `ReactNode` | Timestamp or short description label for the item. |
| `dot` | `ReactNode` | Custom dot node for this item, replacing the default dot indicator when provided. |

### Timeline.Item Ref

`Timeline.Item` forwards `ref` (`TimelineItemInstance`) to the item root `HTMLDivElement` (`role="listitem"`).
