## Drawer API

Import `Drawer`, `DrawerProps`, and `DrawerInstance` from `@cedar-design/ui-react/drawer`. The stylesheet is `@cedar-design/ui-react/drawer/style`.

When focus wraps from a modal edge into a named native radio group, it lands on the checked radio; with no selection, `Tab` lands on the first available radio and `Shift+Tab` lands on the last available radio.

### Drawer Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | - | Controlled visibility state; update `open` from `onOpenChange` in controlled usage. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled visibility state. |
| `placement` | `'left' \| 'right' \| 'top' \| 'bottom'` | `'right'` | Edge from which the drawer slides; side drawers use `width`, while top and bottom drawers use `height`. |
| `width` | `number \| string` | `250` | Panel width for `'left'` and `'right'` drawers. |
| `height` | `number \| string` | `250` | Panel height for `'top'` and `'bottom'` drawers. |
| `popupContainer` | `PopupContainer` | - | Mount target accepting a CSS selector, element, or `false` for inline rendering. |
| `zIndex` | `number` | - | Stacking order (`z-index`) of the drawer layer. |
| `lockScroll` | `boolean` | `true` | Locks background document scrolling while open. |
| `unmountOnClose` | `boolean` | `false` | Unmounts drawer content after closing completes. |
| `overlay` | `boolean` | `true` | Renders the backdrop overlay. |
| `overlayClass` | `string` | - | Custom class name on the backdrop overlay. |
| `overlayStyle` | `CSSProperties` | - | Inline style on the backdrop overlay. |
| `overlayClosable` | `boolean` | `true` | Requests closure on backdrop click; after reopening, a backdrop click requires a press that started during the current opening. |
| `overlayAnimationName` | `string` | `'fade-drawer'` | Transition class prefix for the backdrop. |
| `escToClose` | `boolean` | `true` | Requests closure when `Escape` is pressed. |
| `closeOnRouteChange` | `boolean` | `false` | Closes the drawer automatically upon route navigation. |
| `closable` | `boolean` | `true` | Shows a close button in the default header. |
| `closeButtonAriaLabel` | `string` | `'Close drawer'` | Accessible name for the default header close button. |
| `topDivider` | `boolean` | `false` | Renders a divider below the header. |
| `bottomDivider` | `boolean` | `false` | Renders a divider above the footer. |
| `cancelButton` | `boolean` | `true` | Shows or hides the cancel button in the default footer. |
| `confirmButtonText` | `string` | - | Custom label for the confirm button. |
| `cancelButtonText` | `string` | - | Custom label for the cancel button. |
| `confirmButtonProps` | `ButtonProps` | - | Additional `Button` props forwarded to the confirm button. |
| `cancelButtonProps` | `ButtonProps` | - | Additional `Button` props forwarded to the cancel button. |
| `confirmButtonDisabled` | `boolean` | `false` | Disables the confirm button. |
| `cancelButtonDisabled` | `boolean` | `false` | Disables the cancel button. |
| `confirmButtonLoading` | `boolean` | `false` | Sets the confirm button to loading state. |
| `cancelButtonLoading` | `boolean` | `false` | Sets the cancel button to loading state. |
| `drawerClass` | `string` | - | Custom class name on the drawer panel surface. |
| `drawerStyle` | `CSSProperties` | - | Inline style on the drawer panel surface. |
| `bodyClass` | `string` | - | Custom class name on the drawer body element. |
| `bodyStyle` | `CSSProperties` | - | Inline style on the drawer body element. |
| `aria-label` | `string` | - | Names the drawer when it uses a custom or hidden header. |
| `aria-labelledby` | `string` | - | Element ID reference naming the drawer. |
| `ariaLabel` | `string` | - | CamelCase alias for `aria-label`. |
| `beforeClose` | `DrawerBeforeClose` | - | Intercepts `confirm`, `cancel`, or `close`; return a boolean or `Promise`, or call `done`, and listen to `context.signal` for cancellation. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `header` | `boolean \| ReactNode`, default `true` | Pass `false` to hide the header, `true` for the default header (`title` and close button), or custom header content. |
| `title` | `ReactNode` | Title content rendered inside the default header. |
| `children` | `ReactNode` | Drawer body content. |
| `footer` | `boolean \| ((actions: DialogFooterActions) => ReactNode)`, default `true` | Pass `false` to hide the footer, or a render callback receiving guarded `{ confirm, cancel, close }` actions. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fires when the drawer requests a visibility change. |
| `onOpen` | `() => void` | Fires when opening starts. |
| `onOpened` | `() => void` | Fires when opening finishes. |
| `onClose` | `() => void` | Fires when closing starts. |
| `onClosed` | `() => void` | Fires when closing finishes. |
| `onConfirm` | `(event: Event) => void` | Receives the native event after `beforeClose` allows confirmation and before the close request; if the handler closes and reopens the layer, the new opening remains visible. |
| `onCancel` | `(event: Event) => void` | Receives the native event after `beforeClose` allows cancellation and before the close request; if the handler closes and reopens the layer, the new opening remains visible. |
| `onGuardError` | `(error: unknown, action: DrawerAction) => void` | Receives any exception or rejection thrown by `beforeClose`. |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | Fires when `Escape` is pressed while open. |
| `onClickOverlay` | `(event: Event) => void` | Fires when the backdrop is clicked. |

### Instance Methods

Access imperative drawer actions via `ref` (`DrawerInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `confirm` | `(event?: Event) => void` | Triggers the guarded confirm flow. |
| `cancel` | `(event?: Event) => void` | Triggers the guarded cancel flow. |
| `close` | `(event?: Event) => void` | Closes the drawer directly without running `beforeClose`. |

### Programmatic Service

| Method | Signature | Description |
| --- | --- | --- |
| `Drawer.open` | `(config: DrawerConfig) => DrawerReturn` | Programmatically opens a drawer (`config.content` accepts a node or render function) and returns a handle. |
| `handle.update` | `(config: DrawerUpdateConfig) => void` | Updates an active service drawer instance via its returned handle. |
| `handle.close` | `() => void` | Closes a specific service drawer instance via its returned handle. |
