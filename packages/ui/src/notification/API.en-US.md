## API

Import the `Notification` service, `NotificationComponent`, and related types from `@cedar-design/ui-react/notification`, and load `@cedar-design/ui-react/notification/style` for component styles.

### Notification Static Methods

| Method | Signature | Description |
| --- | --- | --- |
| `Notification.default` | `(config: string \| NotificationConfig) => NotificationReturn` | Shows a default notification and returns a handle with `close()`. Accepts a string or `NotificationConfig`. |
| `Notification.info` | `(config: string \| NotificationConfig) => NotificationReturn` | Shows an info notification and returns a handle with `close()`. Accepts a string or `NotificationConfig`. |
| `Notification.success` | `(config: string \| NotificationConfig) => NotificationReturn` | Shows a success notification and returns a handle with `close()`. Accepts a string or `NotificationConfig`. |
| `Notification.warning` | `(config: string \| NotificationConfig) => NotificationReturn` | Shows a warning notification and returns a handle with `close()`. Accepts a string or `NotificationConfig`. |
| `Notification.error` | `(config: string \| NotificationConfig) => NotificationReturn` | Shows an error notification and returns a handle with `close()`. Accepts a string or `NotificationConfig`. |
| `Notification.remove` | `(id: string) => void` | Requests dismissal of a notification by ID and triggers its close callback. |
| `Notification.clear` | `(position?: NotificationPosition) => void` | Silently clears the queue for a given corner. Omit `position` to clear all corners. |

### NotificationReturn Instance Methods

| Method | Signature | Description |
| --- | --- | --- |
| `close` | `() => void` | Dismisses the notification created by this call and invokes its `onClose` callback. |

### NotificationConfig Options

`NotificationConfig` accepts all `NotificationComponent` props and render props except `ref` and `status` (with `content` required), plus the following queue options:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | `-` | Notification identifier. Reusing the same ID updates the notification in place within its corner; providing `duration` when updating an ID through the service restarts the timer. |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Screen corner where the notification is displayed. |
| `contextWrapper` | `ComponentType<PropsWithChildren>` | `-` | Wrapper component around the corner queue root to provide React context for the queue. |

### NotificationConfig Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClose` | `(id: string \| number) => void` | Called when a service notification closes, receiving the notification ID. |

### NotificationComponent Props

`NotificationComponent` renders an individual `li` notification item and forwards remaining native `li` attributes.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `NotificationVariant` | `'standard'` | Customizes the notification surface variant. |
| `status` | `'default' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` | Semantic status of the notification. |
| `showIcon` | `boolean` | `true` | Whether to show the status icon. |
| `closable` | `boolean` | `false` | Whether to display the close button. |
| `duration` | `number` | `3000` | Auto-dismiss duration in milliseconds (`>= 0`). Use `0` for a persistent notification. Providing a `duration` when updating an ID through the service restarts the timer. |
| `resetOnUpdate` | `boolean` | `false` | Whether to restart the auto-dismiss timer when the component updates. |
| `closeButtonAriaLabel` | `string` | `'Close notification'` | Accessible name (`aria-label`) for the close button. |

### NotificationComponent Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode \| (() => ReactNode)` | Notification title. Accepts a `ReactNode` or a function returning one. |
| `content` | `ReactNode \| (() => ReactNode)` | Notification body content. Accepts a `ReactNode` or a function returning one. Required in `NotificationConfig`. |
| `footer` | `ReactNode \| (() => ReactNode)` | Footer content area. Accepts a `ReactNode` or a function returning one. |
| `icon` | `ReactNode \| (() => ReactNode)` | Custom status icon. Accepts a `ReactNode` or a function returning one. |
| `closeIcon` | `ReactNode \| (() => ReactNode)` | Custom icon inside the close button. |
| `closeIconElement` | `ReactNode \| (() => ReactNode)` | Custom close icon element. |

### NotificationComponent Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClose` | `() => void` | Called when the notification component closes. Unlike the service callback, the component callback takes no arguments. |

### NotificationComponent Ref

The `ref` (`NotificationInstance`) on `NotificationComponent` points to the root `HTMLLIElement`.
