## API

Import `Message` from `@cedar-design/ui-react/message` and its stylesheet from `@cedar-design/ui-react/message/style`. The declarative component is exposed on `Message.Component` (or named export `MessageComponent`).

### MessageComponent Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `open` | Controls declarative message visibility. While open, the close button and timer request `false` through `onOpenChange`; once `open` becomes `false`, the exit animation does not issue another close request. A leaving message is hidden from assistive technology and its inline actions are inactive until it reopens. | `boolean` | `false` |
| `duration` | Auto-dismiss duration as a finite non-negative millisecond value; `0` keeps the message open. Invalid values also leave the message open and emit a development warning. | `number` | `3000` |
| `pauseOnHover` | Pauses the auto-dismiss countdown on hover while preserving remaining time; moving to a new container resumes the countdown when the message is no longer hovered. | `boolean` | `false` |
| `resetOnUpdate` | Allows resetting the countdown to `duration` on in-place updates or `restartTimer()` calls. | `boolean` | `false` |
| `position` | Viewport placement slot for the message. | `'top' \| 'center' \| 'bottom'` | `'top'` |
| `popupContainer` | Portal mount target (CSS selector or element); pass `false` to render inline in place. | `string \| HTMLElement \| false` | - |
| `status` | Semantic status tone. | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `variant` | Visual surface variant. | `MessageVariant` (`SurfaceVariant`) | `'default'` |
| `loading` | Displays the spinning loading indicator. | `boolean` | `false` |
| `showIcon` | Toggles visibility of the status or loading icon. | `boolean` | `true` |
| `closable` | Renders an inline close button. | `boolean` | `false` |
| `closeButtonAriaLabel` | Accessible label applied to the close button. | `string` | `'Close message'` |
| `overlay` | Displays an optional backdrop behind the message. | `boolean` | `false` |
| `overlayClass` | Custom class name applied to the backdrop overlay. | `string` | - |
| `overlayStyle` | Inline styles applied to the backdrop overlay. | `CSSProperties` | - |

### MessageComponent Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative message body content; takes precedence over `content` when both are provided. |
| `content` | `ReactNode \| (() => ReactNode)` | Message body node or zero-argument render function. |
| `icon` | `ReactNode \| (() => ReactNode)` | Custom leading icon node or zero-argument render function. |
| `action` | `ReactNode \| (() => ReactNode)` | Adjacent action control node or zero-argument render function. |

### MessageComponent Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fires with `false` when the close button or timer requests dismissal while open. |
| `onOpen` | `() => void` | Fires when the message starts opening. |
| `onOpened` | `() => void` | Fires when the opening transition finishes. |
| `onClose` | `() => void` | Fires when the message starts closing. |
| `onClosed` | `() => void` | Fires when the closing transition finishes. |

### MessageComponent Methods

Access imperative timer control via `ref` (`MessageInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `restartTimer` | `() => void` | Resets the auto-dismiss countdown when the component is open with `resetOnUpdate` enabled. |

### Message Service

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

## Types

```ts
import {
  MessageComponent,
  Message,
  type MessageConfig,
  type MessageContent,
  type MessageInstance,
  type MessageItem,
  type MessageMethod,
  type MessageOptions,
  type MessagePosition,
  type MessageProps,
  type MessageReturn,
  type MessageStatus,
  type MessageVariant,
} from '@cedar-design/ui-react'
```

### MessageOptions

`MessageOptions` accepts all `Message.Component` props and render props except `ref` (defaulting `popupContainer` to `document.body` for service calls) plus the service-specific options and `id`-receiving close callbacks below.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `id` | Message identity; reusing an `id` in the same `popupContainer` and `position` updates the existing message in place (and restarts its timer when `resetOnUpdate` is enabled). | `string \| number` | - |
| `contextWrapper` | Optional wrapper component rendered around the service host tree to provide React context. | `ComponentType<PropsWithChildren>` | - |
| `onClose` | Fires when a service message begins closing, receiving the message `id`. | `(id: string \| number) => void` | - |
| `onClosed` | Fires after a service message finishes closing and unmounts, receiving the message `id`. | `(id: string \| number) => void` | - |

## CSS Variables

Colors use `--c-message-{variant}-{status}-{bg|content-color|icon-color|border-color|close-color}`. bg sets the panel background; content-color sets body/action text unless separately styled; icon-color sets status icons; border-color sets borders; close-color sets close controls. With a custom background, verify all three foregrounds. Geometry retains platform density rather than forcing equal defaults. Variables must affect actual Portal-container ancestors.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                       | Default / condition                                                                                             | Affected styles                            |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `--c-message-backdrop-filter`                  | `var(--c-sys-backdrop-filter-popup)`                                                                            | `backdrop-filter`                          |
| `--c-message-border-radius`                    | `var(--c-sys-popup-border-radius)`                                                                                     | `border-radius`                            |
| `--c-message-border-style`                     | `solid`                                                                                                         | `border`                                   |
| `--c-message-border-width`                     | `var(--c-sys-popup-border-width)`                                                                               | `border`                                   |
| `--c-message-box-shadow`                       | `var(--c-sys-popup-shadow)`                                                                                     | `box-shadow`                               |
| `--c-message-close-button-margin-left`            | `var(--c-sys-space-4)`                                                                                          | `margin-inline-start`                      |
| `--c-message-close-icon-font-size`             | `12px`                                                                                                          | `font-size`                                |
| `--c-message-close-icon-hover-opacity`         | `0.08`                                                                                                          | `opacity`                                  |
| `--c-message-close-icon-hover-size`            | `20px`                                                                                                          | `height`, `width`                          |
| `--c-message-content-font-size`                | `var(--c-sys-font-size-md)`                                                                                     | `font-size`                                |
| `--c-message-default-danger-background-color`  | `var(--c-sys-color-status-danger)`                                                                              | `background-color`                         |
| `--c-message-default-danger-border-color`      | `transparent`                                                                                                   | `border-color`                             |
| `--c-message-default-danger-close-color`       | `var(--c-sys-color-content-on-danger)`                                                                          | `color`                                    |
| `--c-message-default-danger-content-color`     | `var(--c-sys-color-content-on-danger)`                                                                          | `color`                                    |
| `--c-message-default-danger-icon-color`        | `var(--c-sys-color-content-on-danger)`                                                                          | `color`                                    |
| `--c-message-default-default-background-color` | `var(--c-sys-color-status-default)`                                                                             | `background-color`                         |
| `--c-message-default-default-border-color`     | `transparent`                                                                                                   | `border-color`                             |
| `--c-message-default-default-close-color`      | `var(--c-sys-color-content-on-default)`                                                                         | `color`                                    |
| `--c-message-default-default-content-color`    | `var(--c-sys-color-content-on-default)`                                                                         | `color`                                    |
| `--c-message-default-default-icon-color`       | `var(--c-sys-color-content-on-default)`                                                                         | `color`                                    |
| `--c-message-default-info-background-color`    | `var(--c-sys-color-status-info)`                                                                                | `background-color`                         |
| `--c-message-default-info-border-color`        | `transparent`                                                                                                   | `border-color`                             |
| `--c-message-default-info-close-color`         | `var(--c-sys-color-content-on-info)`                                                                            | `color`                                    |
| `--c-message-default-info-content-color`       | `var(--c-sys-color-content-on-info)`                                                                            | `color`                                    |
| `--c-message-default-info-icon-color`          | `var(--c-sys-color-content-on-info)`                                                                            | `color`                                    |
| `--c-message-default-primary-background-color` | `var(--c-sys-color-action-primary)`                                                                             | `background-color`                         |
| `--c-message-default-primary-border-color`     | `transparent`                                                                                                   | `border-color`                             |
| `--c-message-default-primary-close-color`      | `var(--c-sys-color-content-on-action)`                                                                          | `color`                                    |
| `--c-message-default-primary-content-color`    | `var(--c-sys-color-content-on-action)`                                                                          | `color`                                    |
| `--c-message-default-primary-icon-color`       | `var(--c-sys-color-content-on-action)`                                                                          | `color`                                    |
| `--c-message-default-success-background-color` | `var(--c-sys-color-status-success)`                                                                             | `background-color`                         |
| `--c-message-default-success-border-color`     | `transparent`                                                                                                   | `border-color`                             |
| `--c-message-default-success-close-color`      | `var(--c-sys-color-content-on-success)`                                                                         | `color`                                    |
| `--c-message-default-success-content-color`    | `var(--c-sys-color-content-on-success)`                                                                         | `color`                                    |
| `--c-message-default-success-icon-color`       | `var(--c-sys-color-content-on-success)`                                                                         | `color`                                    |
| `--c-message-default-warning-background-color` | `var(--c-sys-color-status-warning)`                                                                             | `background-color`                         |
| `--c-message-default-warning-border-color`     | `transparent`                                                                                                   | `border-color`                             |
| `--c-message-default-warning-close-color`      | `var(--c-sys-color-content-on-warning)`                                                                         | `color`                                    |
| `--c-message-default-warning-content-color`    | `var(--c-sys-color-content-on-warning)`                                                                         | `color`                                    |
| `--c-message-default-warning-icon-color`       | `var(--c-sys-color-content-on-warning)`                                                                         | `color`                                    |
| `--c-message-icon-font-size`                   | `20px`                                                                                                          | `font-size`                                |
| `--c-message-icon-margin-right`                | `var(--c-sys-space-4)`                                                                                          | `margin-inline-end`, `margin-inline-start` |
| `--c-message-margin-bottom`                    | `var(--c-sys-space-6)`                                                                                          | `margin-bottom`                            |
| `--c-message-padding-bottom`                   | `var(--c-spacing-5)`                                                                                            | `padding`                                  |
| `--c-message-padding-left`                     | `var(--c-sys-space-6)`                                                                                          | `padding`                                  |
| `--c-message-padding-right`                    | `var(--c-sys-space-6)`                                                                                          | `padding`                                  |
| `--c-message-padding-top`                      | `var(--c-spacing-5)`                                                                                            | `padding`                                  |
| `--c-message-text-danger-background-color`     | `var(--c-sys-color-surface-overlay)`                                                                            | `background-color`                         |
| `--c-message-text-danger-border-color`         | `transparent`                                                                                                   | `border-color`                             |
| `--c-message-text-danger-close-color`          | `var(--c-sys-color-content-danger)`                                                                             | `color`                                    |
| `--c-message-text-danger-content-color`        | `var(--c-sys-color-content-danger)`                                                                             | `color`                                    |
| `--c-message-text-danger-icon-color`           | `var(--c-sys-color-content-danger)`                                                                             | `color`                                    |
| `--c-message-text-default-background-color`    | `var(--c-sys-color-surface-overlay)`                                                                            | `background-color`                         |
| `--c-message-text-default-border-color`        | `transparent`                                                                                                   | `border-color`                             |
| `--c-message-text-default-close-color`         | `var(--c-sys-color-content-primary)`                                                                            | `color`                                    |
| `--c-message-text-default-content-color`       | `var(--c-sys-color-content-primary)`                                                                            | `color`                                    |
| `--c-message-text-default-icon-color`          | `var(--c-sys-color-content-primary)`                                                                            | `color`                                    |
| `--c-message-text-info-background-color`       | `var(--c-sys-color-surface-overlay)`                                                                            | `background-color`                         |
| `--c-message-text-info-border-color`           | `transparent`                                                                                                   | `border-color`                             |
| `--c-message-text-info-close-color`            | `var(--c-sys-color-content-info)`                                                                               | `color`                                    |
| `--c-message-text-info-content-color`          | `var(--c-sys-color-content-info)`                                                                               | `color`                                    |
| `--c-message-text-info-icon-color`             | `var(--c-sys-color-content-info)`                                                                               | `color`                                    |
| `--c-message-text-primary-background-color`    | `var(--c-sys-color-surface-overlay)`                                                                            | `background-color`                         |
| `--c-message-text-primary-border-color`        | `transparent`                                                                                                   | `border-color`                             |
| `--c-message-text-primary-close-color`         | `var(--c-sys-color-content-brand)`                                                                              | `color`                                    |
| `--c-message-text-primary-content-color`       | `var(--c-sys-color-content-brand)`                                                                              | `color`                                    |
| `--c-message-text-primary-icon-color`          | `var(--c-sys-color-content-brand)`                                                                              | `color`                                    |
| `--c-message-text-success-background-color`    | `var(--c-sys-color-surface-overlay)`                                                                            | `background-color`                         |
| `--c-message-text-success-border-color`        | `transparent`                                                                                                   | `border-color`                             |
| `--c-message-text-success-close-color`         | `var(--c-sys-color-content-success)`                                                                            | `color`                                    |
| `--c-message-text-success-content-color`       | `var(--c-sys-color-content-success)`                                                                            | `color`                                    |
| `--c-message-text-success-icon-color`          | `var(--c-sys-color-content-success)`                                                                            | `color`                                    |
| `--c-message-text-warning-background-color`    | `var(--c-sys-color-surface-overlay)`                                                                            | `background-color`                         |
| `--c-message-text-warning-border-color`        | `transparent`                                                                                                   | `border-color`                             |
| `--c-message-text-warning-close-color`         | `var(--c-sys-color-content-warning)`                                                                            | `color`                                    |
| `--c-message-text-warning-content-color`       | `var(--c-sys-color-content-warning)`                                                                            | `color`                                    |
| `--c-message-text-warning-icon-color`          | `var(--c-sys-color-content-warning)`                                                                            | `color`                                    |
| `--c-message-tonal-danger-background-color`    | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-tonal-mix), transparent)`               | `background-color`                         |
| `--c-message-tonal-danger-border-color`        | `transparent`                                                                                                   | `border-color`                             |
| `--c-message-tonal-danger-close-color`         | `var(--c-sys-color-content-primary)`                                                                            | `color`                                    |
| `--c-message-tonal-danger-content-color`       | `var(--c-sys-color-content-primary)`                                                                            | `color`                                    |
| `--c-message-tonal-danger-icon-color`          | `var(--c-sys-color-content-danger)`                                                                             | `color`                                    |
| `--c-message-tonal-default-background-color`   | `color-mix(in srgb, var(--c-sys-color-content-primary) var(--c-sys-recipe-tonal-neutral-default), transparent)` | `background-color`                         |
| `--c-message-tonal-default-border-color`       | `transparent`                                                                                                   | `border-color`                             |
| `--c-message-tonal-default-close-color`        | `var(--c-sys-color-content-primary)`                                                                            | `color`                                    |
| `--c-message-tonal-default-content-color`      | `var(--c-sys-color-content-primary)`                                                                            | `color`                                    |
| `--c-message-tonal-default-icon-color`         | `var(--c-sys-color-content-primary)`                                                                            | `color`                                    |
| `--c-message-tonal-info-background-color`      | `color-mix(in srgb, var(--c-sys-color-status-info) var(--c-sys-recipe-tonal-mix), transparent)`                 | `background-color`                         |
| `--c-message-tonal-info-border-color`          | `transparent`                                                                                                   | `border-color`                             |
| `--c-message-tonal-info-close-color`           | `var(--c-sys-color-content-primary)`                                                                            | `color`                                    |
| `--c-message-tonal-info-content-color`         | `var(--c-sys-color-content-primary)`                                                                            | `color`                                    |
| `--c-message-tonal-info-icon-color`            | `var(--c-sys-color-content-info)`                                                                               | `color`                                    |
| `--c-message-tonal-primary-background-color`   | `color-mix(in srgb, var(--c-sys-color-action-primary) var(--c-sys-recipe-tonal-mix), transparent)`              | `background-color`                         |
| `--c-message-tonal-primary-border-color`       | `transparent`                                                                                                   | `border-color`                             |
| `--c-message-tonal-primary-close-color`        | `var(--c-sys-color-content-primary)`                                                                            | `color`                                    |
| `--c-message-tonal-primary-content-color`      | `var(--c-sys-color-content-primary)`                                                                            | `color`                                    |
| `--c-message-tonal-primary-icon-color`         | `var(--c-sys-color-content-brand)`                                                                              | `color`                                    |
| `--c-message-tonal-success-background-color`   | `color-mix(in srgb, var(--c-sys-color-status-success) var(--c-sys-recipe-tonal-mix), transparent)`              | `background-color`                         |
| `--c-message-tonal-success-border-color`       | `transparent`                                                                                                   | `border-color`                             |
| `--c-message-tonal-success-close-color`        | `var(--c-sys-color-content-primary)`                                                                            | `color`                                    |
| `--c-message-tonal-success-content-color`      | `var(--c-sys-color-content-primary)`                                                                            | `color`                                    |
| `--c-message-tonal-success-icon-color`         | `var(--c-sys-color-content-success)`                                                                            | `color`                                    |
| `--c-message-tonal-warning-background-color`   | `color-mix(in srgb, var(--c-sys-color-status-warning) var(--c-sys-recipe-tonal-mix), transparent)`              | `background-color`                         |
| `--c-message-tonal-warning-border-color`       | `transparent`                                                                                                   | `border-color`                             |
| `--c-message-tonal-warning-close-color`        | `var(--c-sys-color-content-primary)`                                                                            | `color`                                    |
| `--c-message-tonal-warning-content-color`      | `var(--c-sys-color-content-primary)`                                                                            | `color`                                    |
| `--c-message-tonal-warning-icon-color`         | `var(--c-sys-color-content-warning)`                                                                            | `color`                                    |
| `--c-message-transition-duration`              | `var(--c-sys-motion-duration-fast)`                                                                             | `animation`, `transition`                  |
| `--c-message-transition-duration-icon`         | `var(--c-transition-duration-4)`                                                                                | `animation`                                |
| `--c-message-transition-timing-function`       | `var(--c-transition-timing-function-linear)`                                                                    | `animation`, `transition`                  |
| `--c-message-transition-timing-function-icon`  | `var(--c-transition-timing-function-overshoot)`                                                                 | `animation`                                |
| `--c-message-wrapper-margin-bottom`            | `var(--c-spacing-12)`                                                                                           | `bottom`                                   |
| `--c-message-wrapper-margin-top`               | `var(--c-spacing-12)`                                                                                           | `top`                                      |
| `--c-message-wrapper-padding-horizontal`       | `var(--c-spacing-5)`                                                                                            | `padding`                                  |
| `--c-message-z-index`                          | `var(--c-z-index-message)`                                                                                      | `z-index`                                  |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-message-border-radius: var(--c-sys-popup-border-radius);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
