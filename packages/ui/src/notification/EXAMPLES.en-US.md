Show a notification with a title, message, and optional actions.

## Basic examples

### Basic usage

Set theme variables on the container that receives the popup or on a wrapping `ThemeProvider` scope.

Show a title, message body, and footer action.

<demo src="./__demos__/NotificationBasics.en-US.tsx"></demo>

## Appearance and states

### Appearance

Left and right corners stay fixed in RTL layouts, while text, icons, and actions follow reading direction.

The service method selects the status: `Notification.default()`, `.info()`, `.success()`, `.warning()`, or `.error()` (where `.error()` maps to `status: 'danger'`). Its `variant` option accepts `default`, `standard`, `text`, `outline`, or `tonal` (default `'standard'`), and reusing an active `id` updates the existing notification in place.

<demo src="./__demos__/NotificationDemo.en-US.tsx"></demo>
