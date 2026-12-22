## API

Import `CountTo`, `CountToProps`, and `CountToInstance` from `@cedar-design/ui-react/count-to`. The stylesheet is `@cedar-design/ui-react/count-to/style`.

### CountTo Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `from` | Starting value; accepts finite numbers or numeric strings. | `number \| string` | `0` |
| `to` | Target value; accepts finite numbers or numeric strings. | `number \| string` | `0` |
| `duration` | Animation duration in milliseconds; accepts non-negative numbers or numeric strings. | `number \| string` | `2000` |
| `precision` | Display precision (integer); floors the current value and supports negative precision. | `number \| string` | `0` |
| `autoStart` | Starts playback automatically on initialization and after reset. | `boolean` | `true` |
| `timingFunction` | Custom easing callback receiving playback progress (`0–1`). | `(progress: number) => number` | - |

### CountTo Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `(scope: { value: number }) => ReactNode` | Render function receiving the precision-adjusted `{ value }`. |

### CountTo Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onEnd` | `() => void` | Runs when the animation reaches the target value. |

### CountTo Methods

Access playback controls through `ref` (`CountToInstance` / `CountToExpose`).

| Method | Signature | Description |
| --- | --- | --- |
| `start` | `() => void` | Starts or resumes the count animation. |
| `pause` | `() => void` | Pauses the count animation. |
| `reset` | `() => void` | Resets back to `from` and starts playback if `autoStart` is `true`. |

## Types

```ts
import {
  CountTo,
  type CountToEmits,
  type CountToExpose,
  type CountToInstance,
  type CountToProps,
  type CountToSlots,
} from '@cedar-design/ui-react'
```

```ts
export type CountToInstance = CountToExpose
export type CountToEmits = {end: []}
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                      | Default / condition                  | Affected styles |
| ----------------------------- | ------------------------------------ | --------------- |
| `--c-count-to-text-color`     | `var(--c-sys-color-content-primary)` | `color`         |
| `--c-count-to-text-font-size` | `var(--c-font-size-lg)`              | `font-size`     |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-count-to-text-color: var(--c-sys-color-content-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
