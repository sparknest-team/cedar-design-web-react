## CountTo API

Import `CountTo`, `CountToProps`, and `CountToInstance` from `@cedar-design/ui-react/count-to`. The stylesheet is `@cedar-design/ui-react/count-to/style`.

### CountTo Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `from` | `number \| string` | `0` | Starting value; accepts finite numbers or numeric strings. |
| `to` | `number \| string` | `0` | Target value; accepts finite numbers or numeric strings. |
| `duration` | `number \| string` | `2000` | Animation duration in milliseconds; accepts non-negative numbers or numeric strings. |
| `precision` | `number \| string` | `0` | Display precision (integer); floors the current value and supports negative precision. |
| `autoStart` | `boolean` | `true` | Starts playback automatically on initialization and after reset. |
| `timingFunction` | `(progress: number) => number` | - | Custom easing callback receiving playback progress (`0–1`). |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `(scope: { value: number }) => ReactNode` | Render function receiving the precision-adjusted `{ value }`. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onEnd` | `() => void` | Runs when the animation reaches the target value. |

### Instance Methods

Access playback controls through `ref` (`CountToInstance` / `CountToExpose`).

| Method | Signature | Description |
| --- | --- | --- |
| `start` | `() => void` | Starts or resumes the count animation. |
| `pause` | `() => void` | Pauses the count animation. |
| `reset` | `() => void` | Resets back to `from` and starts playback if `autoStart` is `true`. |
