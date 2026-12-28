## API

Import `Dialog`, `DialogProps`, and `DialogInstance` from `@cedar-design/ui-react/dialog`. The stylesheet is `@cedar-design/ui-react/dialog/style`.

When focus wraps from a modal edge into a named native radio group, it lands on the checked radio; with no selection, `Tab` lands on the first available radio and `Shift+Tab` lands on the last available radio.

### Dialog Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `open` | Controlled visibility state; update `open` from `onOpenChange` in controlled usage. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled visibility state. | `boolean` | `false` |
| `popupContainer` | Mount target accepting a CSS selector, element, or `false` for inline rendering. | `PopupContainer` | - |
| `zIndex` | Stacking order (`z-index`) of the dialog layer. | `number` | - |
| `lockScroll` | Locks background document scrolling while open. | `boolean` | `true` |
| `unmountOnClose` | Unmounts dialog content after closing finishes. | `boolean` | `false` |
| `overlay` | Renders the modal backdrop overlay. | `boolean` | `true` |
| `overlayClass` | Custom class name on the backdrop overlay. | `string` | - |
| `overlayStyle` | Inline styles on the backdrop overlay. | `CSSProperties` | - |
| `overlayClosable` | Requests closure when clicking the backdrop; after reopening, a backdrop click requires a press that started during the current opening. | `boolean` | `true` |
| `overlayAnimationName` | Transition class prefix for the backdrop (`'fade-in-standard'` when fullscreen, `'fade-modal'` otherwise). | `string` | - |
| `dialogAnimationName` | Transition class prefix for the panel (`'zoom-in'` when fullscreen, `'zoom-modal'` otherwise). `onOpened` and `onClosed` wait for the longest effective panel transition. | `string` | - |
| `escToClose` | Requests closure when `Escape` is pressed. | `boolean` | `true` |
| `closeOnRouteChange` | Closes the dialog automatically upon route navigation. | `boolean` | `false` |
| `status` | Displays a semantic status icon beside the title. | `'info' \| 'success' \| 'warning' \| 'danger'` | - |
| `simple` | Enables compact simple presentation. | `boolean` | `false` |
| `width` | Dialog surface width. | `number \| string` | - |
| `top` | Top offset when `alignCenter` is `false`. | `number \| string` | - |
| `alignCenter` | Centers the dialog vertically and horizontally in the viewport. | `boolean` | `true` |
| `fullscreen` | Expands the dialog to fill the viewport. | `boolean` | `false` |
| `draggable` | Allows dragging the dialog by its header when not fullscreen. | `boolean` | `false` |
| `hideTitle` | Hides the entire header bar. | `boolean` | `false` |
| `closable` | Shows the header close button. | `boolean` | `true` |
| `closeButtonAriaLabel` | Accessible name for the icon-only header close button. | `string` | `'Close dialog'` |
| `topDivider` | Renders a divider below the header. | `boolean` | `false` |
| `bottomDivider` | Renders a divider above the footer. | `boolean` | `false` |
| `flush` | Removes body padding in standard mode while preserving header and footer insets. | `boolean` | `false` |
| `confirmButton` | Shows the confirm action in the default footer. | `boolean` | `true` |
| `cancelButton` | Shows the cancel action in the default footer. | `boolean` | `true` |
| `confirmButtonText` | Custom label for the confirm button. | `string` | - |
| `cancelButtonText` | Custom label for the cancel button. | `string` | - |
| `confirmButtonProps` | Additional `Button` props forwarded to the confirm button. | `ButtonProps` | - |
| `cancelButtonProps` | Additional `Button` props forwarded to the cancel button. | `ButtonProps` | - |
| `confirmButtonDisabled` | Disables the confirm button. | `boolean` | `false` |
| `cancelButtonDisabled` | Disables the cancel button. | `boolean` | `false` |
| `confirmButtonLoading` | Sets the confirm button to loading state. | `boolean` | `false` |
| `cancelButtonLoading` | Sets the cancel button to loading state. | `boolean` | `false` |
| `titleAlign` | Header title alignment. | `'start' \| 'center'` | `'center'` |
| `messageAlign` | Body and message text alignment. | `'left' \| 'center' \| 'right'` | `'left'` |
| `dialogClass` | Custom class name on the dialog panel surface. | `string` | - |
| `dialogStyle` | Inline style on the dialog panel surface. | `CSSProperties` | - |
| `bodyClass` | Custom class name on the dialog body element. | `string` | - |
| `bodyStyle` | Inline style on the dialog body element. | `CSSProperties` | - |
| `aria-label` | Names the dialog surface when the visible title cannot provide its accessible name. | `string` | - |
| `aria-labelledby` | Element ID reference naming the dialog surface. | `string` | - |
| `ariaLabel` | CamelCase alias for `aria-label`. | `string` | - |
| `beforeClose` | Intercepts `confirm`, `cancel`, or `close`; return a boolean or `Promise`, or call `done`, and listen to `context.signal` for cancellation. | `DialogBeforeClose` | - |

### Dialog Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Header title content. |
| `message` | `ReactNode` | Prompt message content; `children` take precedence when supplied. |
| `children` | `ReactNode` | Dialog body content. |
| `footer` | `boolean \| ((actions: DialogFooterActions) => ReactNode)`, default `true` | Pass `false` to hide the footer, or pass a render callback receiving guarded `{ confirm, cancel, close }` actions. |

### Dialog Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fires when the dialog requests a visibility change. |
| `onOpen` | `() => void` | Fires when opening begins. |
| `onOpened` | `() => void` | Fires when the opening transition finishes. |
| `onClose` | `() => void` | Fires when closing begins. |
| `onClosed` | `() => void` | Fires when the closing transition finishes. |
| `onConfirm` | `(event: Event) => void` | Receives the native event after `beforeClose` allows confirmation and before the close request; if the handler closes and reopens the layer, the new opening stays visible. |
| `onCancel` | `(event: Event) => void` | Receives the native event after `beforeClose` allows cancellation and before the close request; if the handler closes and reopens the layer, the new opening stays visible. |
| `onGuardError` | `(error: unknown, action: DialogAction) => void` | Receives any exception or rejection thrown by `beforeClose`. |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | Fires when `Escape` is pressed while open. |
| `onClickOverlay` | `(event: Event) => void` | Fires when the backdrop is clicked. |

### Dialog Methods

Access imperative dialog actions via `ref` (`DialogInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `confirm` | `(event?: Event) => void` | Triggers the guarded confirm flow. |
| `cancel` | `(event?: Event) => void` | Triggers the guarded cancel flow. |
| `close` | `(event?: Event) => void` | Closes the dialog directly without running `beforeClose`. |

### Dialog Service

Each service opener accepts a message string or `DialogConfig` and returns a handle that is also a `Promise<DialogAction | void>` resolving to `'confirm'`, `'cancel'`, or `'close'` when the action commits (use `onClosed` to wait for exit transitions).

| Method | Signature | Description |
| --- | --- | --- |
| `Dialog.open` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | Opens a service dialog with default options. |
| `Dialog.confirm` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | Opens a confirmation dialog preset with `type: 'warning'`. |
| `Dialog.alert` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | Opens an alert dialog without a cancel button and with backdrop/`Escape` dismissal disabled by default. |
| `Dialog.info` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | Opens a single-button `info` service dialog. |
| `Dialog.success` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | Opens a single-button `success` service dialog. |
| `Dialog.warning` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | Opens a single-button `warning` service dialog. |
| `Dialog.error` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | Opens a single-button `error` service dialog. |
| `Dialog.close` | `() => void` | Directly closes the most recently opened service dialog. |
| `Dialog.setDefaultOptions` | `(options: DialogConfig) => void` | Sets global default options for subsequent service dialogs. |
| `Dialog.resetDefaultOptions` | `() => void` | Resets global default options for subsequent service dialogs. |
| `handle.update` | `(config: DialogUpdateConfig) => void` | Updates an active service dialog instance via its returned handle. |
| `handle.close` | `() => void` | Closes a specific service dialog instance directly via its returned handle. |

## Types

```ts
import {
  Dialog,
  type DialogAction,
  type DialogBeforeClose,
  type DialogBeforeHookContext,
  type DialogBeforeHookDone,
  type DialogConfig,
  type DialogInstance,
  type DialogMessageAlign,
  type DialogMethod,
  type DialogProps,
  type DialogRenderContent,
  type DialogReturn,
  type DialogService,
  type DialogStatus,
  type DialogTitleAlign,
  type DialogUpdateConfig,
} from '@cedar-design/ui-react'
```

```ts
export type DialogMessageAlign = NonNullable<import("./DialogPanel").DialogPanelProps["messageAlign"]>
export type DialogTitleAlign = NonNullable<import("./DialogPanel").DialogPanelProps["titleAlign"]>
export type DialogStatus = (typeof dialogStatuses)[number]
```

## CSS Variables

Normal and simple modes grow with their content up to `90dvh`, falling back to `90vh` when unsupported. Beyond this height, only the body scrolls; the title and actions remain visible. Override the limit with `--c-dialog-max-height` or `dialogStyle.maxHeight`; fullscreen mode uses the full viewport height. In non-centered mode, the default top offset is capped at `5dvh`, falling back to `5vh`; an explicit `top` remains application-controlled.

Dialog public color variables have the same meanings as Maple: `--c-dialog-background-color` is the raised panel background (`surface-raised`); `--c-dialog-overlay-background-color` is the scrim; `--c-dialog-title-text-color` and `--c-dialog-content-text-color` are primary content; `--c-dialog-close-button-color` is the secondary action. `--c-dialog-status-{info|success|warning|danger}-color` uses readable content-info/success/warning/danger, not status fills. Business themes should override these component variables; shared themes should override the corresponding system variables. Borders, widths, spacing and layout retain desktop specifications.

The backdrop consumes `sys-color-scrim` through the Dialog component variable. Dialog uses its own backdrop variables. Set a per-instance backdrop variable via `overlayStyle`; a variable on the panel (`dialogStyle`) does not inherit to its sibling backdrop. Explicit `overlayStyle.backgroundColor` wins. Portal-rendered content needs variables on its actual DOM ancestors. Dark themes inherit the same semantic colors; geometry remains platform-specific. Status icons use readable content colors.

Variables are grouped by purpose: background/overlay-background for panel/scrim; border-* for panel/divider borders; title-* for title typography; content-* for body typography; actions-* for actions; close-button-* for the close button; status-* for semantic icons; simple-_/fullscreen-_ for mode dimensions; animation-* for enter/leave motion. width/margin-top control ordinary panel layout. Internal drag/position variables are not public customization points.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                   | Default / condition                         | Affected styles               |
| ------------------------------------------ | ------------------------------------------- | ----------------------------- |
| `--c-dialog-actions-button-gap`            | `var(--c-sys-space-6)`                      | `margin-inline-start`         |
| `--c-dialog-actions-padding`               | `var(--c-sys-space-7) var(--c-sys-space-8)` | `padding`                     |
| `--c-dialog-animation-duration`            | `var(--c-sys-motion-duration-slow)`         | `transition`                  |
| `--c-dialog-animation-easing`              | `var(--c-sys-motion-easing-standard)`       | `transition`                  |
| `--c-dialog-backdrop-filter`               | `var(--c-sys-backdrop-filter-popup)`        | `backdrop-filter`             |
| `--c-dialog-background-color`              | `var(--c-sys-color-surface-raised)`         | `background-color`            |
| `--c-dialog-border-color`                  | `var(--c-sys-popup-border-color)`           | `border-bottom`, `border-top` |
| `--c-dialog-border-radius`                 | `var(--c-sys-popup-border-radius)`                 | `border-radius`               |
| `--c-dialog-border-width`                  | `var(--c-sys-popup-border-width)`           | `border-bottom`, `border-top` |
| `--c-dialog-box-shadow`                    | `var(--c-sys-shadow-lg)`                    | `box-shadow`                  |
| `--c-dialog-close-button-color`            | `var(--c-sys-color-content-secondary)`      | `color`                       |
| `--c-dialog-close-button-font-size`        | `var(--c-sys-font-size-lg)`                 | `font-size`                   |
| `--c-dialog-close-button-inset-inline-end` | `var(--c-sys-space-7)`                      | `inset-inline-end`            |
| `--c-dialog-close-button-size`             | `32px`                                      | `height`, `width`             |
| `--c-dialog-content-font-size`             | `var(--c-sys-font-size-md)`                 | `font-size`                   |
| `--c-dialog-content-line-height`           | `var(--c-line-height)`                      | `line-height`                 |
| `--c-dialog-content-padding`               | `28px var(--c-sys-space-8)`                 | `padding`                     |
| `--c-dialog-content-text-color`            | `var(--c-sys-color-content-primary)`        | `color`                       |
| `--c-dialog-fullscreen-height`             | `100vh`<br>`100dvh`                         | `height`                      |
| `--c-dialog-fullscreen-width`              | `100vw`                                     | `width`                       |
| `--c-dialog-margin-top`                    | `min(100px, 5vh)`<br>`min(100px, 5dvh)`     | `top`                         |
| `--c-dialog-max-height`                    | `90vh`<br>`90dvh`                           | `max-height`                  |
| `--c-dialog-overlay-background-color`      | `var(--c-sys-color-scrim)`                  | `background-color`            |
| `--c-dialog-simple-actions-gap`            | `32px`                                      | `margin-top`                  |
| `--c-dialog-simple-border-radius`          | `var(--c-sys-popup-border-radius)`                 | `border-radius`               |
| `--c-dialog-simple-content-gap`            | `28px`                                      | `margin-bottom`               |
| `--c-dialog-simple-padding`                | `28px 32px 32px`                            | `padding`                     |
| `--c-dialog-simple-width`                  | `400px`                                     | `width`                       |
| `--c-dialog-status-danger-color`           | `var(--c-sys-color-content-danger)`         | `color`                       |
| `--c-dialog-status-icon-gap`               | `var(--c-sys-space-5)`                      | `margin-inline-end`           |
| `--c-dialog-status-icon-size`              | `18px`                                      | `font-size`                   |
| `--c-dialog-status-info-color`             | `var(--c-sys-color-content-info)`           | `color`                       |
| `--c-dialog-status-success-color`          | `var(--c-sys-color-content-success)`        | `color`                       |
| `--c-dialog-status-warning-color`          | `var(--c-sys-color-content-warning)`        | `color`                       |
| `--c-dialog-title-font-size`               | `var(--c-sys-font-size-lg)`                 | `font-size`                   |
| `--c-dialog-title-font-weight`             | `var(--c-sys-font-weight-medium)`           | `font-weight`                 |
| `--c-dialog-title-justify`                 | `center`                                    | `justify-content`             |
| `--c-dialog-title-min-height`              | `48px`                                      | `min-height`                  |
| `--c-dialog-title-padding`                 | `0 var(--c-sys-space-8)`                    | `padding`                     |
| `--c-dialog-title-text-color`              | `var(--c-sys-color-content-primary)`        | `color`                       |
| `--c-dialog-width`                         | `520px`                                     | `width`                       |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-dialog-actions-button-gap: var(--c-sys-space-6);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
