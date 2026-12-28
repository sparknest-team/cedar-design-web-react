## API

Import `ResizeBox`, `ResizeBoxProps`, `ResizeBoxDirection`, and `ResizeBoxInstance` from `@cedar-design/ui-react/resize-box`. The stylesheet is `@cedar-design/ui-react/resize-box/style`.

### ResizeBox Props

With a handle focused, use arrow keys in `10px` steps, `Shift` with an arrow key (or `PageUp` / `PageDown`) in `50px` steps, or `Home` to go to `0`. Each handle uses `spinbutton` semantics and reports its current value.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `width` | Controlled width in CSS pixels (non-negative finite number). Use callbacks to apply requested values; when omitted, width is resized internally by the component | `number` | `-` |
| `height` | Controlled height in CSS pixels (non-negative finite number). Use callbacks to apply requested values; when omitted, height is resized internally by the component | `number` | `-` |
| `component` | Root HTML tag name | `string` | `'div'` |
| `directions` | Enabled physical resize edges (`'left' \| 'right' \| 'top' \| 'bottom'`). An empty array hides all handles | `ResizeBoxDirection[]`<br>`ResizeBoxDirection: 'left' \| 'right' \| 'bottom' \| 'top'` | `['right']` |

### ResizeBox Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered inside the resizable container |
| `resizeTrigger` | `(direction: ResizeBoxDirection) => ReactNode` | Renders custom content for each handle, receiving the physical edge |
| `resizeTriggerIcon` | `(direction: ResizeBoxDirection) => ReactNode` | Renders a custom icon inside the default handle wrapper, receiving the physical edge (used when `resizeTrigger` is not provided) |

### ResizeBox Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onWidthChange` | `(width: number) => void` | Receives the requested width in pixels after drag or keyboard input |
| `onHeightChange` | `(height: number) => void` | Receives the requested height in pixels after drag or keyboard input |
| `onMovingStart` | `(event: MouseEvent) => void` | Reports drag start |
| `onMoving` | `(size: { width: number; height: number }, event: MouseEvent) => void` | Reports requested `width` and `height` during pointer movement |
| `onMovingEnd` | `(event: MouseEvent) => void` | Reports drag finish or cancellation |

### ResizeBox Methods

`ref` (`ResizeBoxInstance`) points to the root `HTMLElement`.

## Types

```ts
import {
  ResizeBox,
  type ResizeBoxDirection,
  type ResizeBoxInstance,
  type ResizeBoxProps,
} from '@cedar-design/ui-react'
```

```ts
export type ResizeBoxInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                  | Default / condition        | Affected styles       |
| ----------------------------------------- | -------------------------- | --------------------- |
| `--c-resize-box-trigger-background-color` | `var(--c-color-neutral-3)` | `background-color`    |
| `--c-resize-box-trigger-icon-font-size`   | `12px`                     | `font-size`, `margin` |
| `--c-resize-box-trigger-icon-color`       | `var(--c-sys-color-content-primary)`    | `color`               |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-resize-box-trigger-background-color: var(--c-color-neutral-3);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
