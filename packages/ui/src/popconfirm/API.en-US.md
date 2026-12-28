## API

Import `Popconfirm`, `PopconfirmProps`, and `PopconfirmInstance` from `@cedar-design/ui-react/popconfirm`. The stylesheet is `@cedar-design/ui-react/popconfirm/style`. `Popconfirm` also accepts the remaining positioning and popup styling options from `Trigger` (`AnchoredPopupProps`).

### Popconfirm Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `reference` | External reference element or selector to anchor the popup. | `HTMLElement \| SVGElement \| string` | `-` |
| `open` | Controlled visibility state, paired with `onOpenChange`. | `boolean` | `-` |
| `defaultOpen` | Initial uncontrolled visibility state. | `boolean` | `false` |
| `placement` | Placement of the confirmation popup relative to the trigger. | `TriggerPlacement` | `'top'` |
| `trigger` | Interaction event(s) that open and close the popup. | `TriggerEvent \| readonly TriggerEvent[]` | `'click'` |
| `strategy` | CSS positioning strategy for the popup. | `'absolute' \| 'fixed'` | `'absolute'` |
| `popupContainer` | Mount target for the popup; accepts a selector, an element, or `false` (inline). | `string \| HTMLElement \| false` | `-` |
| `clickOutsideToClose` | Whether clicking outside requests closing the popup. | `boolean` | `true` |
| `escToClose` | Whether pressing `Escape` requests closing the popup. | `boolean` | `true` |
| `restoreFocus` | Whether focus returns to the trigger element upon closing. | `boolean` | `true` |
| `disabled` | Disables trigger interaction. | `boolean` | `false` |

If a custom button callback synchronously replaces the `beforeConfirm` or `beforeCancel` guard, confirm or cancel again to start a new action. Removing the component inside the action callback cancels the subsequent close request.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `status` | Semantic status and default status icon. | `'info' \| 'success' \| 'warning' \| 'danger'` | `'info'` |
| `confirmButtonText` | Confirm button label; defaults to the active locale message. | `string` | `-` |
| `cancelText` | Cancel button label; defaults to the active locale message. | `string` | `-` |
| `confirmButtonLoading` | Loading state of the confirm button. | `boolean` | `false` |
| `confirmButtonProps` | Additional `Button` props forwarded to the confirm button. | `ButtonProps` | `-` |
| `cancelButtonProps` | Additional `Button` props forwarded to the cancel button. | `ButtonProps` | `-` |
| `beforeConfirm` | Intercepts confirmation. Return a boolean or Promise, or call `done`; a denial leaves the popup open. | `(payload: { action: 'confirm' }, done: BeforeHookDone, context: ActionGuardContext) => BeforeHookResult` | `-` |
| `beforeCancel` | Intercepts cancellation. Return a boolean or Promise, or call `done`; a denial leaves the popup open. | `(payload: { action: 'cancel' }, done: BeforeHookDone, context: ActionGuardContext) => BeforeHookResult` | `-` |

### Popconfirm Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | Trigger element wrapped by `Popconfirm`. |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | Custom trigger renderer; spread `scope.bindReference()` onto the actual trigger element. |
| `content` | `ReactNode` | Confirmation message body content. |
| `icon` | `ReactNode` | Custom leading icon overriding the default icon for `status`. |

### Popconfirm Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Called when visibility requests an update. |
| `onConfirm` | `() => void` | Reports confirmation after `beforeConfirm` allows it. |
| `onCancel` | `() => void` | Reports cancellation after `beforeCancel` allows it. |
| `onGuardError` | `(error: unknown, action: 'confirm' \| 'cancel') => void` | Receives any error thrown or rejected by `beforeConfirm` or `beforeCancel` along with the action type. |
| `onOpen` | `() => void` | Called when the opening transition starts. |
| `onOpened` | `() => void` | Called when the opening transition finishes. |
| `onClose` | `() => void` | Called when the closing transition starts. |
| `onClosed` | `() => void` | Called when the closing transition finishes. |

### Popconfirm Methods

Access `PopconfirmInstance` via `ref` to call the following methods:

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Imperatively opens the popup. |
| `close` | `() => void` | Imperatively closes the popup. |
| `resize` | `() => void` | Remeasures and repositions the open popup. |
| `focusReference` | `() => void` | Moves focus back to the reference trigger element. |
| `setReference` | `(target?: HTMLElement \| SVGElement \| string) => void` | Updates the external reference target dynamically. |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | Returns the currently resolved reference element. |
| `isTopLayer` | `(event?: Event) => boolean` | Checks whether this popup is the top layer and owns an optional event. |

## Types

```ts
import {
  Popconfirm,
  type PopconfirmBeforeCancel,
  type PopconfirmBeforeConfirm,
  type PopconfirmInstance,
  type PopconfirmProps,
  type PopconfirmStatus,
} from '@cedar-design/ui-react'
```

```ts
export type PopconfirmBeforeConfirm = Guard<"confirm">
export type PopconfirmBeforeCancel = Guard<"cancel">
export type PopconfirmStatus = (typeof popconfirmStatuses)[number]
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                         | Default / condition                  | Affected styles         |
| ------------------------------------------------ | ------------------------------------ | ----------------------- |
| `--c-popconfirm-backdrop-filter`                 | `var(--c-sys-backdrop-filter-popup)` | `backdrop-filter`       |
| `--c-popconfirm-border-color`                    | `var(--c-color-neutral-3)`           | `border`                |
| `--c-popconfirm-border-radius`                   | `var(--c-sys-popup-border-radius)`          | `border-radius`         |
| `--c-popconfirm-border-width`                    | `var(--c-sys-popup-border-width)`    | `border`                |
| `--c-popconfirm-box-shadow`                      | `var(--c-sys-popup-shadow)`          | `box-shadow`            |
| `--c-popconfirm-button-margin-left`              | `var(--c-sys-space-4)`               | `margin-inline-start`   |
| `--c-popconfirm-content-background-color`        | `var(--c-sys-color-surface-overlay)` | `background-color`      |
| `--c-popconfirm-content-text-color`              | `var(--c-sys-color-content-secondary)`              | `color`                 |
| `--c-popconfirm-font-size`                       | `var(--c-sys-font-size-md)`          | `font-size`             |
| `--c-popconfirm-icon-margin-right`               | `var(--c-sys-space-4)`               | `margin-inline-end`     |
| `--c-popconfirm-line-height`                     | `var(--c-line-height)`               | `height`, `line-height` |
| `--c-popconfirm-padding-horizontal`              | `var(--c-sys-space-6)`               | `padding`               |
| `--c-popconfirm-padding-vertical`                | `var(--c-sys-space-6)`               | `padding`               |
| `--c-popconfirm-status-danger-title-icon-color`  | `var(--c-sys-color-content-danger)`  | `color`                 |
| `--c-popconfirm-status-info-title-icon-color`    | `var(--c-sys-color-content-info)`    | `color`                 |
| `--c-popconfirm-status-success-title-icon-color` | `var(--c-sys-color-content-success)` | `color`                 |
| `--c-popconfirm-title-font-size`                 | `var(--c-sys-font-size-md)`          | `font-size`, `height`   |
| `--c-popconfirm-title-icon-color`                | `var(--c-sys-color-content-warning)` | `color`                 |
| `--c-popconfirm-title-icon-size`                 | `18px`                               | `font-size`             |
| `--c-popconfirm-title-margin-bottom`             | `var(--c-sys-space-6)`               | `margin-bottom`         |
| `--c-popconfirm-title-text-color`                | `var(--c-sys-color-content-primary)`              | `color`                 |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-popconfirm-border-color: var(--c-color-neutral-3);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
