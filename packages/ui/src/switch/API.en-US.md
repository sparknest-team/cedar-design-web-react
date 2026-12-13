## Switch API

Import `Switch`, `SwitchProps`, `SwitchValue`, `SwitchSize`, `SwitchVariant`, `SwitchInstance`, and `SwitchBeforeChange` from `@cedar-design/ui-react/switch`. The component stylesheet is `@cedar-design/ui-react/switch/style`.

Calling `event.preventDefault()` in `onClick` cancels the toggle for pointer, `Enter`, and `Space` activation; a cancelled activation does not run `beforeChange`. Content rendered through a Portal outside the switch button DOM receives independent click, keyboard, and focus events.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `SwitchValue \| null` | `-` | Controlled switch state value (`SwitchValue = string \| number \| boolean`). |
| `defaultValue` | `SwitchValue` | `uncheckedValue` | Initial state value in uncontrolled mode; falls back to `uncheckedValue` when omitted. |
| `checkedValue` | `SwitchValue` | `true` | Value representing the checked state (boolean, string, or number). |
| `uncheckedValue` | `SwitchValue` | `false` | Value representing the unchecked state (boolean, string, or number). |
| `shape` | `'default' \| 'rounded' \| 'pill'` | `'default'` | Track and thumb corner shape. |
| `variant` | `'default' \| 'outline' \| 'tonal' \| 'line'` | `'default'` | Visual style variant of the switch. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Switch size; inherits from context when omitted (`xs` maps to `sm`, `xl` maps to `lg`). |
| `status` | `SemanticStatus` | `undefined` | Semantic status color when checked; preserves default look when omitted. |
| `ripple` | `boolean` | `true` | Enables ripple feedback on the handle when activated. |
| `handleElevation` | `boolean \| number` | `true` | Shadow elevation on the handle; `true` equals `2`, `false` disables shadow, and numbers are clamped to `0–24`. |
| `checkedColor` | `string` | `-` | Custom track color when checked. |
| `uncheckedColor` | `string` | `-` | Custom track color when unchecked. |
| `loadingColor` | `string` | `-` | Custom color for the loading indicator. |
| `disabled` | `boolean` | `false` | Disables the switch and blocks activation. |
| `readOnly` | `boolean` | `false` | Prevents state toggling while still allowing focus and `onClick` notifications. |
| `loading` | `boolean` | `false` | Marks the switch as loading, blocking activation and replacing the handle icon with a spinner. |
| `aria-label` | `string` | `-` | Accessible name for an icon-only switch when no visible label is associated. |
| `beforeChange` | `SwitchBeforeChange` | `-` | Pre-toggle guard with signature `(payload: { value: SwitchValue; previousValue: SwitchValue \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => boolean \| void \| Promise<boolean \| void>`. Return a boolean or Promise, or call `done`; `false` or rejection cancels the attempt, and repeat activation is blocked while pending. |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Field editing mode; `click` or `dblclick` enables deferred popup editing. Consecutive interactions in an open editor each update the latest draft; canceling the editor discards queued click and keyboard events. |
| `open` | `boolean` | `-` | Controlled visibility of the deferred editor popup. |
| `defaultOpen` | `boolean` | `false` | Initial visibility of the deferred editor popup in uncontrolled mode. |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | Mount target for the deferred editor popup; pass `false` to mount inline. |
| `beforeCommit` | `(payload: { value: SwitchValue \| null; previousValue: SwitchValue \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => boolean \| void \| Promise<boolean \| void>` | `-` | Commit validation guard before saving a deferred edit. |
| `clearable` | `boolean` | `false` | Enables clearing in deferred editing mode. |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | Values treated as empty for read presentation and empty-state display. |
| `emptyValue` | `SwitchValue \| null \| (() => SwitchValue \| null)` | `uncheckedValue` | Value (or factory) written on clear; falls back to `uncheckedValue` when omitted. |
| `readPretty` | `boolean` | `false` | Renders the formatted read-only presentation view. |
| `emptyText` | `string` | `'-'` | Fallback text displayed when the value is empty in `readPretty` or deferred editing trigger view. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `checkedText` | `ReactNode` | Track text displayed when checked; hidden in the `line` variant and `sm` size. |
| `uncheckedText` | `ReactNode` | Track text displayed when unchecked; hidden in the `line` variant and `sm` size. |
| `checkedIcon` | `ReactNode` | Handle icon when checked; replaced by the loading indicator while loading or pending. |
| `uncheckedIcon` | `ReactNode` | Handle icon when unchecked; replaced by the loading indicator while loading or pending. |
| `renderRead` | `(value: SwitchValue \| null) => ReactNode` | Custom renderer for the `readPretty` view. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement> \| KeyboardEvent<HTMLButtonElement>) => void` | Notified first on allowed pointer or keyboard (`Enter` / `Space`) activation. While an IME is composing text, `Enter` and `Space` are handled by the IME instead. |
| `onValueChange` | `(value: SwitchValue \| null) => void` | Called with the accepted value before `onChange`. |
| `onChange` | `(value: SwitchValue \| null, event: Event) => void` | Called after `onValueChange` with the accepted value and originating native event. |
| `onOpenChange` | `(open: boolean) => void` | Called when the deferred editor popup requests to open or close. |
| `onFocus` | `(event: FocusEvent<HTMLButtonElement>) => void` | Called when the switch button receives focus (ignoring portalled descendants outside the button). |
| `onBlur` | `(event: FocusEvent<HTMLButtonElement>) => void` | Called when the switch button loses focus (ignoring portalled descendants outside the button). |

### Ref

`ref` (`SwitchInstance`, i.e., `HTMLButtonElement`) forwards the native `<button>` element in `direct` mode; in delayed editing (`click` or `dblclick`), it refers to the mounted switch button inside the open editor.
