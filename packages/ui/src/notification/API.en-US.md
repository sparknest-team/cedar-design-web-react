## API

Import the `Notification` service, `NotificationComponent`, and related types from `@cedar-design/ui-react/notification`, and load `@cedar-design/ui-react/notification/style` for component styles.

### Notification Service

| Method | Signature | Description |
| --- | --- | --- |
| `Notification.default` | `(config: string \| NotificationConfig) => NotificationReturn` | Shows a default notification and returns a handle with `close()`. Accepts a string or `NotificationConfig`. |
| `Notification.info` | `(config: string \| NotificationConfig) => NotificationReturn` | Shows an info notification and returns a handle with `close()`. Accepts a string or `NotificationConfig`. |
| `Notification.success` | `(config: string \| NotificationConfig) => NotificationReturn` | Shows a success notification and returns a handle with `close()`. Accepts a string or `NotificationConfig`. |
| `Notification.warning` | `(config: string \| NotificationConfig) => NotificationReturn` | Shows a warning notification and returns a handle with `close()`. Accepts a string or `NotificationConfig`. |
| `Notification.error` | `(config: string \| NotificationConfig) => NotificationReturn` | Shows an error notification and returns a handle with `close()`. Accepts a string or `NotificationConfig`. |
| `Notification.remove` | `(id: string) => void` | Requests dismissal of a notification by ID and triggers its close callback. |
| `Notification.clear` | `(position?: NotificationPosition) => void` | Silently clears the queue for a given corner. Omit `position` to clear all corners. |

### NotificationReturn Methods

| Method | Signature | Description |
| --- | --- | --- |
| `close` | `() => void` | Dismisses the notification created by this call and invokes its `onClose` callback. |

### NotificationConfig Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClose` | `(id: string \| number) => void` | Called when a service notification closes, receiving the notification ID. |

### NotificationComponent Props

`NotificationComponent` renders an individual `li` notification item and forwards remaining native `li` attributes.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `variant` | Customizes the notification surface variant. | `NotificationVariant` | `'standard'` |
| `status` | Semantic status of the notification. | `'default' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `showIcon` | Whether to show the status icon. | `boolean` | `true` |
| `closable` | Whether to display the close button. | `boolean` | `false` |
| `duration` | Auto-dismiss duration in milliseconds (`>= 0`). Use `0` for a persistent notification. Providing a `duration` when updating an ID through the service restarts the timer. | `number` | `3000` |
| `resetOnUpdate` | Whether to restart the auto-dismiss timer when the component updates. | `boolean` | `false` |
| `closeButtonAriaLabel` | Accessible name (`aria-label`) for the close button. | `string` | `'Close notification'` |

### NotificationComponent Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode \| (() => ReactNode)` | Notification title. Accepts a `ReactNode` or a function returning one. |
| `content` | `ReactNode \| (() => ReactNode)` | Notification body content. Accepts a `ReactNode` or a function returning one. Required in `NotificationConfig`. |
| `footer` | `ReactNode \| (() => ReactNode)` | Footer content area. Accepts a `ReactNode` or a function returning one. |
| `icon` | `ReactNode \| (() => ReactNode)` | Custom status icon. Accepts a `ReactNode` or a function returning one. |
| `closeIcon` | `ReactNode \| (() => ReactNode)` | Custom icon inside the close button. |
| `closeIconElement` | `ReactNode \| (() => ReactNode)` | Custom close icon element. |

### NotificationComponent Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClose` | `() => void` | Called when the notification component closes. Unlike the service callback, the component callback takes no arguments. |

### NotificationComponent Methods

The `ref` (`NotificationInstance`) on `NotificationComponent` points to the root `HTMLLIElement`.

## Types

```ts
import {
  Notification,
  NotificationComponent,
  type NotificationConfig,
  type NotificationContent,
  type NotificationInstance,
  type NotificationMethod,
  type NotificationPosition,
  type NotificationProps,
  type NotificationReturn,
  type NotificationStatus,
  type NotificationVariant,
} from '@cedar-design/ui-react'
```

### NotificationConfig

`NotificationConfig` accepts all `NotificationComponent` props and render props except `ref` and `status` (with `content` required), plus the following queue options:

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `id` | Notification identifier. Reusing the same ID updates the notification in place within its corner; providing `duration` when updating an ID through the service restarts the timer. | `string` | `-` |
| `position` | Screen corner where the notification is displayed. | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` |
| `contextWrapper` | Wrapper component around the corner queue root to provide React context for the queue. | `ComponentType<PropsWithChildren>` | `-` |

## CSS Variables

Without an explicit variant, panels use surface-overlay; body/title use content-primary; close buttons use content-secondary; borders use border-default. Status icons use their corresponding content colors. Colors are grouped by status. Custom backgrounds require checking content/icon/close contrast. Plain-text actions/footers inherit panel content color; applications own independently styled slots.

wrapper-* controls list position/spacing; padding-_/margin-_ control panel layout; icon-_/title-_/content-* control typography; close-* controls close buttons; border-_/box-shadow control borders/shadows; transition-_ controls motion; z-index controls stacking. Existing geometry/motion defaults remain. The table lists actual declarations, not a claim that every historical geometry variable has verified consumers.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                            | Default / condition                                                                                                                                                                 | Affected styles      |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `--c-notification-backdrop-filter`                  | `var(--c-sys-backdrop-filter-popup)`                                                                                                                                                | `backdrop-filter`    |
| `--c-notification-border-radius`                    | `var(--c-sys-popup-border-radius)`                                                                                                                                                         | `border-radius`      |
| `--c-notification-border-style`                     | `solid`                                                                                                                                                                             | `border`             |
| `--c-notification-border-width`                     | `var(--c-sys-popup-border-width)`                                                                                                                                                   | `border`             |
| `--c-notification-box-shadow`                       | `var(--c-sys-popup-shadow)`                                                                                                                                                         | `box-shadow`         |
| `--c-notification-close-icon-color`                 | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`              |
| `--c-notification-close-icon-font-size`             | `12px`                                                                                                                                                                              | `font-size`          |
| `--c-notification-close-icon-hover-size`            | `20px`                                                                                                                                                                              | `height`, `width`    |
| `--c-notification-close-icon-right`                 | `var(--c-sys-space-5)`                                                                                                                                                              | `inset-inline-end`   |
| `--c-notification-close-icon-top`                   | `var(--c-sys-space-5)`                                                                                                                                                              | `top`                |
| `--c-notification-content-font-size`                | `var(--c-sys-font-size-md)`                                                                                                                                                         | `font-size`          |
| `--c-notification-danger-background-color`          | `var(--c-sys-color-surface-overlay)`                                                                                                                                                | `background-color`   |
| `--c-notification-danger-border-color`              | `var(--c-sys-color-border-default)`                                                                                                                                                 | `border-color`       |
| `--c-notification-danger-content-color`             | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`              |
| `--c-notification-danger-icon-color`                | `var(--c-sys-color-content-danger)`                                                                                                                                                 | `color`              |
| `--c-notification-danger-title-color`               | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`              |
| `--c-notification-default-danger-background-color`  | `var(--c-sys-color-status-danger)`                                                                                                                                                  | `background-color`   |
| `--c-notification-default-default-background-color` | `var(--c-color-black)`<br>`var(--c-gray-9)` (`:root[cedar-theme='dark']`)                                                                                                           | `background-color`   |
| `--c-notification-default-default-color`            | `var(--c-sys-color-content-on-dark)`<br>`var(--c-sys-color-content-on-bright)` (`:root[cedar-theme='dark']`)                                                                        | `color`              |
| `--c-notification-default-info-background-color`    | `var(--c-sys-color-status-info)`                                                                                                                                                    | `background-color`   |
| `--c-notification-default-success-background-color` | `var(--c-sys-color-status-success)`                                                                                                                                                 | `background-color`   |
| `--c-notification-default-warning-background-color` | `var(--c-sys-color-status-warning)`                                                                                                                                                 | `background-color`   |
| `--c-notification-footer-margin-top`                | `var(--c-sys-space-6)`                                                                                                                                                              | `margin-top`         |
| `--c-notification-icon-font-size`                   | `24px`                                                                                                                                                                              | `font-size`          |
| `--c-notification-icon-margin-right`                | `var(--c-sys-space-6)`                                                                                                                                                              | `padding-inline-end` |
| `--c-notification-info-background-color`            | `var(--c-sys-color-surface-overlay)`                                                                                                                                                | `background-color`   |
| `--c-notification-info-border-color`                | `var(--c-sys-color-border-default)`                                                                                                                                                 | `border-color`       |
| `--c-notification-info-content-color`               | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`              |
| `--c-notification-info-icon-color`                  | `var(--c-sys-color-content-info)`                                                                                                                                                   | `color`              |
| `--c-notification-info-title-color`                 | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`              |
| `--c-notification-margin-bottom`                    | `var(--c-sys-space-7)`                                                                                                                                                              | `margin-bottom`      |
| `--c-notification-normal-background-color`          | `var(--c-sys-color-surface-overlay)`                                                                                                                                                | `background-color`   |
| `--c-notification-normal-border-color`              | `var(--c-sys-color-border-default)`                                                                                                                                                 | `border`             |
| `--c-notification-normal-content-color`             | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`              |
| `--c-notification-normal-icon-color`                | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`              |
| `--c-notification-normal-title-color`               | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`              |
| `--c-notification-padding-bottom`                   | `var(--c-sys-space-7)`                                                                                                                                                              | `padding`            |
| `--c-notification-padding-left`                     | `var(--c-sys-space-7)`                                                                                                                                                              | `padding`, `width`   |
| `--c-notification-padding-right`                    | `var(--c-sys-space-7)`                                                                                                                                                              | `padding`, `width`   |
| `--c-notification-padding-top`                      | `var(--c-sys-space-7)`                                                                                                                                                              | `padding`            |
| `--c-notification-success-background-color`         | `var(--c-sys-color-surface-overlay)`                                                                                                                                                | `background-color`   |
| `--c-notification-success-border-color`             | `var(--c-sys-color-border-default)`                                                                                                                                                 | `border-color`       |
| `--c-notification-success-content-color`            | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`              |
| `--c-notification-success-icon-color`               | `var(--c-sys-color-content-success)`                                                                                                                                                | `color`              |
| `--c-notification-success-title-color`              | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`              |
| `--c-notification-title-font-size`                  | `var(--c-font-size-title-1)`                                                                                                                                                        | `font-size`          |
| `--c-notification-title-font-weight`                | `var(--c-sys-font-weight-medium)`                                                                                                                                                   | `font-weight`        |
| `--c-notification-title-margin-bottom`              | `var(--c-sys-space-2)`                                                                                                                                                              | `margin-top`         |
| `--c-notification-tonal-danger-background-color`    | `color-mix(in srgb, var(--c-sys-color-status-danger) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-danger) 18%, transparent)` (`:root[cedar-theme='dark']`)    | `background-color`   |
| `--c-notification-tonal-default-background-color`   | `color-mix(in srgb, var(--c-sys-color-content-primary) 8%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-content-on-dark) 12%, transparent)` (`:root[cedar-theme='dark']`) | `background-color`   |
| `--c-notification-tonal-info-background-color`      | `color-mix(in srgb, var(--c-sys-color-status-info) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-info) 18%, transparent)` (`:root[cedar-theme='dark']`)        | `background-color`   |
| `--c-notification-tonal-success-background-color`   | `color-mix(in srgb, var(--c-sys-color-status-success) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-success) 18%, transparent)` (`:root[cedar-theme='dark']`)  | `background-color`   |
| `--c-notification-tonal-warning-background-color`   | `color-mix(in srgb, var(--c-sys-color-status-warning) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-warning) 18%, transparent)` (`:root[cedar-theme='dark']`)  | `background-color`   |
| `--c-notification-transition-duration`              | `var(--c-sys-motion-duration-standard)`                                                                                                                                             | `transition`         |
| `--c-notification-transition-duration-enter`        | `var(--c-transition-duration-4)`                                                                                                                                                    | `transition`         |
| `--c-notification-transition-duration-leave`        | `var(--c-sys-motion-duration-slow)`                                                                                                                                                 | `transition`         |
| `--c-notification-transition-timing-function`       | `var(--c-transition-timing-function-linear)`                                                                                                                                        | `transition`         |
| `--c-notification-transition-timing-function-enter` | `var(--c-transition-timing-function-overshoot)`                                                                                                                                     | `transition`         |
| `--c-notification-transition-timing-function-leave` | `var(--c-transition-timing-function-standard)`                                                                                                                                      | `transition`         |
| `--c-notification-warning-background-color`         | `var(--c-sys-color-surface-overlay)`                                                                                                                                                | `background-color`   |
| `--c-notification-warning-border-color`             | `var(--c-sys-color-border-default)`                                                                                                                                                 | `border-color`       |
| `--c-notification-warning-content-color`            | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`              |
| `--c-notification-warning-icon-color`               | `var(--c-sys-color-content-warning)`                                                                                                                                                | `color`              |
| `--c-notification-warning-title-color`              | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`              |
| `--c-notification-width`                            | `300px`                                                                                                                                                                             | `width`              |
| `--c-notification-wrapper-margin-bottom`            | `var(--c-sys-space-7)`                                                                                                                                                              | `bottom`             |
| `--c-notification-wrapper-margin-left`              | `var(--c-sys-space-7)`                                                                                                                                                              | `left`               |
| `--c-notification-wrapper-margin-right`             | `var(--c-sys-space-7)`                                                                                                                                                              | `right`              |
| `--c-notification-wrapper-margin-top`               | `var(--c-sys-space-7)`                                                                                                                                                              | `top`                |
| `--c-notification-z-index`                          | `var(--c-z-index-notification)`                                                                                                                                                     | `z-index`            |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-notification-border-radius: var(--c-sys-popup-border-radius);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
