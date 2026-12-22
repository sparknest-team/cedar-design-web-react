## API

Import `Countdown`, `CountdownProps`, `CountdownInstance`, and `CountdownTimeData` from `@cedar-design/ui-react/countdown`. The stylesheet is `@cedar-design/ui-react/countdown/style`.

### Countdown Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `time` | Remaining duration in milliseconds; accepts numbers or numeric strings. | `number \| string` | `0` |
| `format` | Display format tokens supporting `DD`, `HH`, `mm`, `ss`, and `S`, `SS`, or `SSS`. Omitted larger units roll into the next smaller unit. | `string` | `'HH:mm:ss'` |
| `autoStart` | Controls automatic playback after initialization and `reset()`. | `boolean` | `true` |

### Countdown Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `(time: CountdownTimeData) => ReactNode` | Custom render callback receiving `CountdownTimeData` (`{ days, hours, minutes, seconds, milliseconds }`) in place of `format`. |

### Countdown Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(time: CountdownTimeData) => void` | Fires on timer updates with `CountdownTimeData` (`days`, `hours`, `minutes`, `seconds`, `milliseconds`). |
| `onEnd` | `() => void` | Runs when the countdown reaches zero. |

### Countdown Methods

Access playback controls through `ref` (`CountdownInstance` / `CountdownExpose`).

| Method | Signature | Description |
| --- | --- | --- |
| `start` | `() => void` | Starts or resumes the countdown timer. |
| `pause` | `() => void` | Pauses the countdown while preserving remaining time. |
| `reset` | `() => void` | Resets remaining time to `time` and restarts if `autoStart` is `true`. |

## Types

```ts
import {
  Countdown,
  type CountdownEmits,
  type CountdownExpose,
  type CountdownInstance,
  type CountdownProps,
  type CountdownSlots,
  type CountdownTimeData,
} from '@cedar-design/ui-react'
```

```ts
export type CountdownInstance = CountdownExpose
export type CountdownEmits = {change:[time:CountdownTimeData]
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                       | Default / condition                  | Affected styles |
| ------------------------------ | ------------------------------------ | --------------- |
| `--c-countdown-text-color`     | `var(--c-sys-color-content-primary)` | `color`         |
| `--c-countdown-text-font-size` | `var(--c-font-size-lg)`              | `font-size`     |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-countdown-text-color: var(--c-sys-color-content-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
