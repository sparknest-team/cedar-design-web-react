Show a notification with a title, message, and optional actions.

## Basic examples

### Basic usage

Set theme variables on the container that receives the popup.

<demo src="./__demos__/NotificationBasics.en-US.tsx"></demo>

## Appearance and states

### Appearance

Left and right corners stay fixed in RTL. Text, icons, and actions follow reading direction.

The service method selects the status: `Notification.default()`, `.info()`, `.success()`, `.warning()`, or `.error()` (where `.error()` maps to `status: 'danger'`). Its `variant` option accepts `default`, `standard`, `text`, `outline`, or `tonal` (default `'standard'`).

<demo src="./__demos__/NotificationVariants.en-US.tsx"></demo>
