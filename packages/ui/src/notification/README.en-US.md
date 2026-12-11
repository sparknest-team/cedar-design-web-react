# Notification

Start and finish an export to update the same notification. The close button dismisses it.

[Report export](./__demos__/NotificationDemo.en-US.tsx)

Use `Notification.default()` for a neutral status. Omit `variant` for the original notification surface, or choose `default`, `standard`, `text`, `outline`, or `tonal`. Updating the variant on the same ID preserves the notification and its remaining duration.

When notifications need React context, pass a provider component as `contextWrapper` on the first notification in that corner. It receives the list as `children`. Subsequent notifications in the same corner use that provider until the entire list has closed and unmounted.

Set `--c-notification-z-index` on the document root or a theme scope around the notification list to control its stacking order. When the value is unset, the list uses the higher of the theme’s `--c-z-index-notification` and the allocated layer. [Complete example](./__demos__/NotificationLayer.en-US.tsx)

Set theme variables on the container that receives the notification or one of its ancestors. In RTL layouts, positions ending in `left` and `right` still refer to the physical screen edges. Text, icons, and actions follow reading direction.

```ts
import { Notification, type NotificationProps, type NotificationInstance } from "@cedar-design/ui-react/notification";
```

Clearing a corner releases its IDs and leaves other corners intact. Reusing a cleared ID creates a new notification. Clearing does not call the close callback. [Open the queue example](#components/notification)
