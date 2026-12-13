## Dialog API

Import `Dialog`, `DialogProps`, and `DialogInstance` from `@cedar-design/ui-react/dialog`. The stylesheet is `@cedar-design/ui-react/dialog/style`.

When focus wraps from a modal edge into a named native radio group, it lands on the checked radio; with no selection, `Tab` lands on the first available radio and `Shift+Tab` lands on the last available radio.

### Dialog Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | - | Controlled visibility state; update `open` from `onOpenChange` in controlled usage. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled visibility state. |
| `popupContainer` | `PopupContainer` | - | Mount target accepting a CSS selector, element, or `false` for inline rendering. |
| `zIndex` | `number` | - | Stacking order (`z-index`) of the dialog layer. |
| `lockScroll` | `boolean` | `true` | Locks background document scrolling while open. |
| `unmountOnClose` | `boolean` | `false` | Unmounts dialog content after closing finishes. |
| `overlay` | `boolean` | `true` | Renders the modal backdrop overlay. |
| `overlayClass` | `string` | - | Custom class name on the backdrop overlay. |
| `overlayStyle` | `CSSProperties` | - | Inline styles on the backdrop overlay. |
| `overlayClosable` | `boolean` | `true` | Requests closure when clicking the backdrop; after reopening, a backdrop click requires a press that started during the current opening. |
| `overlayAnimationName` | `string` | - | Transition class prefix for the backdrop (`'fade-in-standard'` when fullscreen, `'fade-modal'` otherwise). |
| `dialogAnimationName` | `string` | - | Transition class prefix for the panel (`'zoom-in'` when fullscreen, `'zoom-modal'` otherwise). `onOpened` and `onClosed` wait for the longest effective panel transition. |
| `escToClose` | `boolean` | `true` | Requests closure when `Escape` is pressed. |
| `closeOnRouteChange` | `boolean` | `false` | Closes the dialog automatically upon route navigation. |
| `status` | `'info' \| 'success' \| 'warning' \| 'danger'` | - | Displays a semantic status icon beside the title. |
| `simple` | `boolean` | `false` | Enables compact simple presentation. |
| `width` | `number \| string` | - | Dialog surface width. |
| `top` | `number \| string` | - | Top offset when `alignCenter` is `false`. |
| `alignCenter` | `boolean` | `true` | Centers the dialog vertically and horizontally in the viewport. |
| `fullscreen` | `boolean` | `false` | Expands the dialog to fill the viewport. |
| `draggable` | `boolean` | `false` | Allows dragging the dialog by its header when not fullscreen. |
| `hideTitle` | `boolean` | `false` | Hides the entire header bar. |
| `closable` | `boolean` | `true` | Shows the header close button. |
| `closeButtonAriaLabel` | `string` | `'Close dialog'` | Accessible name for the icon-only header close button. |
| `topDivider` | `boolean` | `false` | Renders a divider below the header. |
| `bottomDivider` | `boolean` | `false` | Renders a divider above the footer. |
| `confirmButton` | `boolean` | `true` | Shows the confirm action in the default footer. |
| `cancelButton` | `boolean` | `true` | Shows the cancel action in the default footer. |
| `confirmButtonText` | `string` | - | Custom label for the confirm button. |
| `cancelButtonText` | `string` | - | Custom label for the cancel button. |
| `confirmButtonProps` | `ButtonProps` | - | Additional `Button` props forwarded to the confirm button. |
| `cancelButtonProps` | `ButtonProps` | - | Additional `Button` props forwarded to the cancel button. |
| `confirmButtonDisabled` | `boolean` | `false` | Disables the confirm button. |
| `cancelButtonDisabled` | `boolean` | `false` | Disables the cancel button. |
| `confirmButtonLoading` | `boolean` | `false` | Sets the confirm button to loading state. |
| `cancelButtonLoading` | `boolean` | `false` | Sets the cancel button to loading state. |
| `titleAlign` | `'start' \| 'center'` | `'center'` | Header title alignment. |
| `messageAlign` | `'left' \| 'center' \| 'right'` | `'left'` | Body and message text alignment. |
| `dialogClass` | `string` | - | Custom class name on the dialog panel surface. |
| `dialogStyle` | `CSSProperties` | - | Inline style on the dialog panel surface. |
| `bodyClass` | `string` | - | Custom class name on the dialog body element. |
| `bodyStyle` | `CSSProperties` | - | Inline style on the dialog body element. |
| `aria-label` | `string` | - | Names the dialog surface when the visible title cannot provide its accessible name. |
| `aria-labelledby` | `string` | - | Element ID reference naming the dialog surface. |
| `ariaLabel` | `string` | - | CamelCase alias for `aria-label`. |
| `beforeClose` | `DialogBeforeClose` | - | Intercepts `confirm`, `cancel`, or `close`; return a boolean or `Promise`, or call `done`, and listen to `context.signal` for cancellation. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Header title content. |
| `message` | `ReactNode` | Prompt message content; `children` take precedence when supplied. |
| `children` | `ReactNode` | Dialog body content. |
| `footer` | `boolean \| ((actions: DialogFooterActions) => ReactNode)`, default `true` | Pass `false` to hide the footer, or pass a render callback receiving guarded `{ confirm, cancel, close }` actions. |

### Event Callbacks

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

### Instance Methods

Access imperative dialog actions via `ref` (`DialogInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `confirm` | `(event?: Event) => void` | Triggers the guarded confirm flow. |
| `cancel` | `(event?: Event) => void` | Triggers the guarded cancel flow. |
| `close` | `(event?: Event) => void` | Closes the dialog directly without running `beforeClose`. |

### Programmatic Service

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
