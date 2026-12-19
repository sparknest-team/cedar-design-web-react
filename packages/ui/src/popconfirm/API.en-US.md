## Popconfirm API

Import `Popconfirm`, `PopconfirmProps`, and `PopconfirmInstance` from `@cedar-design/ui-react/popconfirm`. The stylesheet is `@cedar-design/ui-react/popconfirm/style`. `Popconfirm` also accepts the remaining positioning and popup styling options from `Trigger` (`AnchoredPopupProps`).

### Trigger and Placement

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `reference` | `HTMLElement \| SVGElement \| string` | `-` | External reference element or selector to anchor the popup. |
| `open` | `boolean` | `-` | Controlled visibility state, paired with `onOpenChange`. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled visibility state. |
| `placement` | `TriggerPlacement` | `'top'` | Placement of the confirmation popup relative to the trigger. |
| `trigger` | `TriggerEvent \| readonly TriggerEvent[]` | `'click'` | Interaction event(s) that open and close the popup. |
| `strategy` | `'absolute' \| 'fixed'` | `'absolute'` | CSS positioning strategy for the popup. |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | Mount target for the popup; accepts a selector, an element, or `false` (inline). |
| `clickOutsideToClose` | `boolean` | `true` | Whether clicking outside requests closing the popup. |
| `escToClose` | `boolean` | `true` | Whether pressing `Escape` requests closing the popup. |
| `restoreFocus` | `boolean` | `true` | Whether focus returns to the trigger element upon closing. |
| `disabled` | `boolean` | `false` | Disables trigger interaction. |

### Confirm and Cancel

If a custom button callback synchronously replaces the `beforeConfirm` or `beforeCancel` guard, confirm or cancel again to start a new action. Removing the component inside the action callback cancels the subsequent close request.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `'info' \| 'success' \| 'warning' \| 'danger'` | `'info'` | Semantic status and default status icon. |
| `confirmButtonText` | `string` | `-` | Confirm button label; defaults to the active locale message. |
| `cancelText` | `string` | `-` | Cancel button label; defaults to the active locale message. |
| `confirmButtonLoading` | `boolean` | `false` | Loading state of the confirm button. |
| `confirmButtonProps` | `ButtonProps` | `-` | Additional `Button` props forwarded to the confirm button. |
| `cancelButtonProps` | `ButtonProps` | `-` | Additional `Button` props forwarded to the cancel button. |
| `beforeConfirm` | `(payload: { action: 'confirm' }, done: BeforeHookDone, context: ActionGuardContext) => BeforeHookResult` | `-` | Intercepts confirmation. Return a boolean or Promise, or call `done`; a denial leaves the popup open. |
| `beforeCancel` | `(payload: { action: 'cancel' }, done: BeforeHookDone, context: ActionGuardContext) => BeforeHookResult` | `-` | Intercepts cancellation. Return a boolean or Promise, or call `done`; a denial leaves the popup open. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | Trigger element wrapped by `Popconfirm`. |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | Custom trigger renderer; spread `scope.bindReference()` onto the actual trigger element. |
| `content` | `ReactNode` | Confirmation message body content. |
| `icon` | `ReactNode` | Custom leading icon overriding the default icon for `status`. |

### Event Callbacks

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

### Instance Methods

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
