## Ellipsis API

Import `Ellipsis`, `EllipsisProps`, and `EllipsisInstance` from `@cedar-design/ui-react/ellipsis`, and its stylesheet from `@cedar-design/ui-react/ellipsis/style`.

### Ellipsis Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lineClamp` | `number \| string` | - | Number of lines before clamping (finite number of at least `1`); defaults to single-line truncation when omitted. Ensure the container has a bounded width. |
| `expandTrigger` | `'click'` | - | Set to `'click'` to toggle expansion via pointer click, `Enter`, or `Space`. |
| `expand` | `boolean` | - | Controlled expanded state. |
| `defaultExpand` | `boolean` | `false` | Initial uncontrolled expanded state. |
| `tooltip` | `boolean \| Omit<TooltipProps, 'children'>` | `true` | Enables the `Tooltip` by default; pass `false` to disable it, or pass `Tooltip` options. Tooltip content resolves from `tooltipContent`, then `tooltip.content`, then `children`. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content truncated by the ellipsis container. |
| `tooltipContent` | `ReactNode` | Explicit content shown inside the tooltip; takes precedence over `tooltip.content` and `children`. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onExpandChange` | `(expanded: boolean) => void` | Receives the requested expanded state when toggled under `expandTrigger="click"`. |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Runs on clicks inside the ellipsis element; calling `event.preventDefault()` prevents built-in toggling. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | Runs on key presses on the ellipsis element; calling `event.preventDefault()` prevents `Enter` / `Space` toggling. |

### Ref

`ref` (`EllipsisInstance`, `HTMLDivElement`) points to the root `div` element.
