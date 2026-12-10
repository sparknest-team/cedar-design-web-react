## Countdown API

Import `Countdown`, `CountdownProps`, `CountdownInstance`, and `TimeData` from `@cedar-design/ui-react/countdown`. The stylesheet is `@cedar-design/ui-react/countdown/style`.

### Countdown Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `time` | `number \| string` | `0` | Remaining duration in milliseconds; accepts numbers or numeric strings. |
| `format` | `string` | `'HH:mm:ss'` | Display format tokens supporting `DD`, `HH`, `mm`, `ss`, and `S`, `SS`, or `SSS`. Omitted larger units roll into the next smaller unit. |
| `autoStart` | `boolean` | `true` | Controls automatic playback after initialization and `reset()`. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `(time: TimeData) => ReactNode` | Custom render callback receiving `TimeData` (`{ days, hours, minutes, seconds, milliseconds }`) in place of `format`. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(time: TimeData) => void` | Fires on timer updates with `TimeData` (`days`, `hours`, `minutes`, `seconds`, `milliseconds`). |
| `onEnd` | `() => void` | Runs when the countdown reaches zero. |

### Instance Methods

Access playback controls through `ref` (`CountdownInstance` / `CountdownExpose`).

| Method | Signature | Description |
| --- | --- | --- |
| `start` | `() => void` | Starts or resumes the countdown timer. |
| `pause` | `() => void` | Pauses the countdown while preserving remaining time. |
| `reset` | `() => void` | Resets remaining time to `time` and restarts if `autoStart` is `true`. |
