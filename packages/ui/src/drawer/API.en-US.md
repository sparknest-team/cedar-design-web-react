## API

Import `Drawer`, `DrawerProps`, and `DrawerInstance` from `@cedar-design/ui-react/drawer`. The stylesheet is `@cedar-design/ui-react/drawer/style`.

When focus wraps from a modal edge into a named native radio group, it lands on the checked radio; with no selection, `Tab` lands on the first available radio and `Shift+Tab` lands on the last available radio.

### Drawer Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `open` | Controlled visibility state; update `open` from `onOpenChange` in controlled usage. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled visibility state. | `boolean` | `false` |
| `placement` | Edge from which the drawer slides; side drawers use `width`, while top and bottom drawers use `height`. | `'left' \| 'right' \| 'top' \| 'bottom'` | `'right'` |
| `width` | Panel width for `'left'` and `'right'` drawers. | `number \| string` | `250` |
| `height` | Panel height for `'top'` and `'bottom'` drawers. | `number \| string` | `250` |
| `popupContainer` | Mount target accepting a CSS selector, element, or `false` for inline rendering. | `PopupContainer` | - |
| `zIndex` | Stacking order (`z-index`) of the drawer layer. | `number` | - |
| `lockScroll` | Locks background document scrolling while open. | `boolean` | `true` |
| `unmountOnClose` | Unmounts drawer content after closing completes. | `boolean` | `false` |
| `overlay` | Renders the backdrop overlay. | `boolean` | `true` |
| `overlayClass` | Custom class name on the backdrop overlay. | `string` | - |
| `overlayStyle` | Inline style on the backdrop overlay. | `CSSProperties` | - |
| `overlayClosable` | Requests closure on backdrop click; after reopening, a backdrop click requires a press that started during the current opening. | `boolean` | `true` |
| `overlayAnimationName` | Transition class prefix for the backdrop. | `string` | `'fade-drawer'` |
| `escToClose` | Requests closure when `Escape` is pressed. | `boolean` | `true` |
| `closeOnRouteChange` | Closes the drawer automatically upon route navigation. | `boolean` | `false` |
| `closable` | Shows a close button in the default header. | `boolean` | `true` |
| `closeButtonAriaLabel` | Accessible name for the default header close button. | `string` | `'Close drawer'` |
| `topDivider` | Renders a divider below the header. | `boolean` | `false` |
| `bottomDivider` | Renders a divider above the footer. | `boolean` | `false` |
| `flush` | Removes body padding while preserving header and footer insets for full-bleed lists or tables. | `boolean` | `false` |
| `cancelButton` | Shows or hides the cancel button in the default footer. | `boolean` | `true` |
| `confirmButtonText` | Custom label for the confirm button. | `string` | - |
| `cancelButtonText` | Custom label for the cancel button. | `string` | - |
| `confirmButtonProps` | Additional `Button` props forwarded to the confirm button. | `ButtonProps` | - |
| `cancelButtonProps` | Additional `Button` props forwarded to the cancel button. | `ButtonProps` | - |
| `confirmButtonDisabled` | Disables the confirm button. | `boolean` | `false` |
| `cancelButtonDisabled` | Disables the cancel button. | `boolean` | `false` |
| `confirmButtonLoading` | Sets the confirm button to loading state. | `boolean` | `false` |
| `cancelButtonLoading` | Sets the cancel button to loading state. | `boolean` | `false` |
| `drawerClass` | Custom class name on the drawer panel surface. | `string` | - |
| `drawerStyle` | Inline style on the drawer panel surface. | `CSSProperties` | - |
| `bodyClass` | Custom class name on the drawer body element. | `string` | - |
| `bodyStyle` | Inline style on the drawer body element. | `CSSProperties` | - |
| `aria-label` | Names the drawer when it uses a custom or hidden header. | `string` | - |
| `aria-labelledby` | Element ID reference naming the drawer. | `string` | - |
| `ariaLabel` | CamelCase alias for `aria-label`. | `string` | - |
| `beforeClose` | Intercepts `confirm`, `cancel`, or `close`; return a boolean or `Promise`, or call `done`, and listen to `context.signal` for cancellation. | `(payload: { action: DrawerAction }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => boolean \| void \| Promise<boolean \| void>` | - |

### Drawer Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `header` | `boolean \| ReactNode`, default `true` | Pass `false` to hide the header, `true` for the default header (`title` and close button), or custom header content. |
| `title` | `ReactNode` | Title content rendered inside the default header. |
| `children` | `ReactNode` | Drawer body content. |
| `footer` | `boolean \| ((actions: DialogFooterActions) => ReactNode)`, default `true` | Pass `false` to hide the footer, or a render callback receiving guarded `{ confirm, cancel, close }` actions. |

### Drawer Events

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

### Drawer Methods

Access imperative drawer actions via `ref` (`DrawerInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `confirm` | `(event?: Event) => void` | Triggers the guarded confirm flow. |
| `cancel` | `(event?: Event) => void` | Triggers the guarded cancel flow. |
| `close` | `(event?: Event) => void` | Closes the drawer directly without running `beforeClose`. |

### Drawer Service

| Method | Signature | Description |
| --- | --- | --- |
| `Drawer.open` | `(config: DrawerConfig) => DrawerReturn` | Programmatically opens a drawer (`config.content` accepts a node or render function) and returns a handle. |
| `handle.update` | `(config: DrawerUpdateConfig) => void` | Updates an active service drawer instance via its returned handle. |
| `handle.close` | `() => void` | Closes a specific service drawer instance via its returned handle. |

## Types

```ts
import {
  Drawer,
  type DrawerAction,
  type DrawerConfig,
  type DrawerInstance,
  type DrawerMethod,
  type DrawerPlacement,
  type DrawerProps,
  type DrawerReturn,
  type DrawerUpdateConfig,
} from '@cedar-design/ui-react'
```

```ts
export type DrawerPlacement = (typeof DRAWER_PLACEMENTS)[number]
```

## CSS Variables

Built-in fade and four-direction slide disable transitions and initial displacement under `prefers-reduced-motion: reduce`. Adapt custom animations to the reduced-motion preference in your application.

Panel bg uses surface-raised; overlay-bg uses sys-color-scrim; header-text-color/content-text-color use content-primary, with the close button inheriting header-text-color; border-color uses border-default. Drawer keeps its existing geometry, motion and stacking defaults. Drawer is a Cedar component; Maple does not define empty same-name variables.

overlay-style sets instance scrim variables; drawer-style sets panel variables. These sibling nodes do not inherit variables from one another. Set global system theme variables on a real common ancestor. Explicit background props take precedence over variable consumption.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                | Default / condition                            | Affected styles               |
| --------------------------------------- | ---------------------------------------------- | ----------------------------- |
| `--c-drawer-backdrop-filter`            | `var(--c-sys-backdrop-filter-popup)`           | `backdrop-filter`             |
| `--c-drawer-background-color`           | `var(--c-sys-color-surface-raised)`            | `background-color`            |
| `--c-drawer-border-color`               | `var(--c-sys-color-border-default)`            | `border-bottom`, `border-top` |
| `--c-drawer-border-radius`              | `0px`                                          | `border-radius`               |
| `--c-drawer-border-width`               | `var(--c-sys-popup-border-width)`              | `border-bottom`, `border-top` |
| `--c-drawer-box-shadow`                 | `var(--c-sys-shadow-lg)`                       | `box-shadow`                  |
| `--c-drawer-close-button-margin-left`      | `var(--c-sys-space-4)`                         | `margin-inline-start`         |
| `--c-drawer-close-icon-font-size`       | `var(--c-size-3)`                              | `font-size`                   |
| `--c-drawer-content-padding-vertical`   | `var(--c-sys-space-5)`                         | `padding`                     |
| `--c-drawer-content-text-color`         | `var(--c-sys-color-content-primary)`           | `color`                       |
| `--c-drawer-footer-button-margin-left`  | `var(--c-sys-space-5)`                         | `margin-inline-start`         |
| `--c-drawer-footer-padding-vertical`    | `var(--c-sys-space-6)`                         | `padding`                     |
| `--c-drawer-header-font-size`           | `var(--c-font-size-title-1)`                   | `font-size`                   |
| `--c-drawer-header-font-weight`         | `var(--c-sys-font-weight-medium)`              | `font-weight`                 |
| `--c-drawer-header-height`              | `var(--c-size-12)`                             | `height`                      |
| `--c-drawer-header-text-color`          | `var(--c-sys-color-content-primary)`           | `color`                       |
| `--c-drawer-line-height`                | `var(--c-line-height)`                         | `line-height`                 |
| `--c-drawer-overlay-background-color`   | `var(--c-sys-color-scrim)`                     | `background-color`            |
| `--c-drawer-padding-horizontal`         | `var(--c-sys-space-6)`                         | `padding`                     |
| `--c-drawer-transition-duration`        | `var(--c-sys-motion-duration-slow)`            | `transition`                  |
| `--c-drawer-transition-timing-function` | `var(--c-transition-timing-function-standard)` | `transition`                  |
| `--c-drawer-z-index`                    | `var(--c-z-index-drawer)`                      | `z-index`                     |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-drawer-border-color: var(--c-sys-color-border-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
