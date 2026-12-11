## Alert API

Import `Alert`, `AlertProps`, `AlertInstance`, `AlertStatus`, and `AlertVariant` from `@cedar-design/ui-react/alert`, and its stylesheet from `@cedar-design/ui-react/alert/style`.

### Alert Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `'info' \| 'success' \| 'warning' \| 'danger' \| 'default'` | `'info'` | Semantic status color of the alert. |
| `variant` | `'standard' \| 'default' \| 'text' \| 'outline' \| 'tonal'` | `'standard'` | Visual appearance variant. |
| `message` | `string` | - | Plain-text alert message. `children` take precedence over `message` when provided. |
| `showIcon` | `boolean` | `true` | Shows or hides the status icon. |
| `closable` | `boolean` | `false` | Enables the close control. The close control supports `Enter` and `Space` activation. |
| `banner` | `boolean` | `false` | Enables full-width banner layout. |
| `center` | `boolean` | `false` | Centers the alert layout. |
| `color` | `string` | - | Custom background color override. |
| `elevation` | `boolean \| number` | `false` | Shadow elevation level; `true` applies the default elevation, a number selects a specific level, and `false` disables elevation. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Optional alert title content. |
| `children` | `ReactNode` | Custom body content; takes precedence over `message`. |
| `icon` | `ReactNode` | Custom status icon rendered when `showIcon` is `true`. |
| `action` | `ReactNode` | Optional action node rendered beside the body. |
| `closeIcon` | `ReactNode` | Custom icon for the close control when `closable` is `true`. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClose` | `(event: MouseEvent<HTMLDivElement>) => void` | Runs once when dismissal starts. |
| `onClosed` | `() => void` | Runs after the leave transition finishes and removes the alert. With no motion, dismissal completes immediately. Mount a new `Alert` to show it again. |

### Ref

`ref` (`AlertInstance`, `HTMLDivElement`) points to the alert root `div` element while it is mounted.
