## ResizeBox API

Import `ResizeBox`, `ResizeBoxProps`, `ResizeBoxDirection`, and `ResizeBoxInstance` from `@cedar-design/ui-react/resize-box`. The stylesheet is `@cedar-design/ui-react/resize-box/style`.

### Props

With a handle focused, use arrow keys in `10px` steps, `Shift` with an arrow key (or `PageUp` / `PageDown`) in `50px` steps, or `Home` to go to `0`. Each handle uses `spinbutton` semantics and reports its current value.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `width` | `number` | `-` | Controlled width in CSS pixels (non-negative finite number). Use callbacks to apply requested values; when omitted, width is resized internally by the component |
| `height` | `number` | `-` | Controlled height in CSS pixels (non-negative finite number). Use callbacks to apply requested values; when omitted, height is resized internally by the component |
| `component` | `string` | `'div'` | Root HTML tag name |
| `directions` | `ResizeBoxDirection[]` | `['right']` | Enabled physical resize edges (`'left' \| 'right' \| 'top' \| 'bottom'`). An empty array hides all handles |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered inside the resizable container |
| `resizeTrigger` | `(direction: ResizeBoxDirection) => ReactNode` | Renders custom content for each handle, receiving the physical edge |
| `resizeTriggerIcon` | `(direction: ResizeBoxDirection) => ReactNode` | Renders a custom icon inside the default handle wrapper, receiving the physical edge (used when `resizeTrigger` is not provided) |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onWidthChange` | `(width: number) => void` | Receives the requested width in pixels after drag or keyboard input |
| `onHeightChange` | `(height: number) => void` | Receives the requested height in pixels after drag or keyboard input |
| `onMovingStart` | `(event: MouseEvent) => void` | Reports drag start |
| `onMoving` | `(size: { width: number; height: number }, event: MouseEvent) => void` | Reports requested `width` and `height` during pointer movement |
| `onMovingEnd` | `(event: MouseEvent) => void` | Reports drag finish or cancellation |

### Ref

`ref` (`ResizeBoxInstance`) points to the root `HTMLElement`.
