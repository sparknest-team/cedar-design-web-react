## Message API

Import `Message` from `@cedar-design/ui-react/message` and its stylesheet from `@cedar-design/ui-react/message/style`. The declarative component is exposed on `Message.Component` (or named export `MessageComponent`).

### Message.Component Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `false` | Controls declarative message visibility. While open, the close button and timer request `false` through `onOpenChange`; once `open` becomes `false`, the exit animation does not issue another close request. A leaving message is hidden from assistive technology and its inline actions are inactive until it reopens. |
| `duration` | `number` | `3000` | Auto-dismiss duration as a finite non-negative millisecond value; `0` keeps the message open. Invalid values also leave the message open and emit a development warning. |
| `pauseOnHover` | `boolean` | `false` | Pauses the auto-dismiss countdown on hover while preserving remaining time; moving to a new container resumes the countdown when the message is no longer hovered. |
| `resetOnUpdate` | `boolean` | `false` | Allows resetting the countdown to `duration` on in-place updates or `restartTimer()` calls. |
| `position` | `'top' \| 'center' \| 'bottom'` | `'top'` | Viewport placement slot for the message. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Portal mount target (CSS selector or element); pass `false` to render inline in place. |
| `status` | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` | Semantic status tone. |
| `variant` | `MessageVariant` (`SurfaceVariant`) | `'default'` | Visual surface variant. |
| `loading` | `boolean` | `false` | Displays the spinning loading indicator. |
| `showIcon` | `boolean` | `true` | Toggles visibility of the status or loading icon. |
| `closable` | `boolean` | `false` | Renders an inline close button. |
| `closeButtonAriaLabel` | `string` | `'Close message'` | Accessible label applied to the close button. |
| `overlay` | `boolean` | `false` | Displays an optional backdrop behind the message. |
| `overlayClass` | `string` | - | Custom class name applied to the backdrop overlay. |
| `overlayStyle` | `CSSProperties` | - | Inline styles applied to the backdrop overlay. |

### Message.Component Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative message body content; takes precedence over `content` when both are provided. |
| `content` | `ReactNode \| (() => ReactNode)` | Message body node or zero-argument render function. |
| `icon` | `ReactNode \| (() => ReactNode)` | Custom leading icon node or zero-argument render function. |
| `action` | `ReactNode \| (() => ReactNode)` | Adjacent action control node or zero-argument render function. |

### Message.Component Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fires with `false` when the close button or timer requests dismissal while open. |
| `onOpen` | `() => void` | Fires when the message starts opening. |
| `onOpened` | `() => void` | Fires when the opening transition finishes. |
| `onClose` | `() => void` | Fires when the message starts closing. |
| `onClosed` | `() => void` | Fires when the closing transition finishes. |

### Message.Component Instance Methods

Access imperative timer control via `ref` (`MessageInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `restartTimer` | `() => void` | Resets the auto-dismiss countdown when the component is open with `resetOnUpdate` enabled. |

### MessageOptions Service Options

`MessageOptions` accepts all `Message.Component` props and render props except `ref` (defaulting `popupContainer` to `document.body` for service calls) plus the service-specific options and `id`-receiving close callbacks below.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string \| number` | - | Message identity; reusing an `id` in the same `popupContainer` and `position` updates the existing message in place (and restarts its timer when `resetOnUpdate` is enabled). |
| `contextWrapper` | `ComponentType<PropsWithChildren>` | - | Optional wrapper component rendered around the service host tree to provide React context. |
| `onClose` | `(id: string \| number) => void` | - | Fires when a service message begins closing, receiving the message `id`. |
| `onClosed` | `(id: string \| number) => void` | - | Fires after a service message finishes closing and unmounts, receiving the message `id`. |

### Message Service Methods

All show methods accept an options object or a plain string and return a `MessageReturn` handle (`{ close: () => void }`).

| Method | Signature | Description |
| --- | --- | --- |
| `Message` | `(options?: MessageOptions \| string) => MessageReturn` | Shows a message from an options object or string and returns a handle providing `close()`. |
| `Message.primary` | `(options?: MessageOptions \| string) => MessageReturn` | Shortcut for showing a message with `status: 'primary'`. |
| `Message.info` | `(options?: MessageOptions \| string) => MessageReturn` | Shortcut for showing a message with `status: 'info'`. |
| `Message.success` | `(options?: MessageOptions \| string) => MessageReturn` | Shortcut for showing a message with `status: 'success'`. |
| `Message.warning` | `(options?: MessageOptions \| string) => MessageReturn` | Shortcut for showing a message with `status: 'warning'`. |
| `Message.error` | `(options?: MessageOptions \| string) => MessageReturn` | Shortcut for showing a message with `status: 'danger'`. |
| `Message.loading` | `(options?: MessageOptions \| string) => MessageReturn` | Shortcut for showing a loading message (`loading: true`); defaults `duration` to `0` (persistent) unless explicitly specified. |
| `Message.clear` | `(position?: MessagePosition) => void` | Closes active service messages for one `position` (`'top'`, `'center'`, or `'bottom'`) or across all positions when omitted. |
| `Message.setDefaultOptions` | `(options: MessageOptions) => void` | Sets default options applied to subsequent service calls. |
| `Message.resetDefaultOptions` | `() => void` | Resets service default options back to built-in defaults. |
