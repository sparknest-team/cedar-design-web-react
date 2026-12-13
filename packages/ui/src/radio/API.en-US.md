## Radio API

Import `Radio`, `RadioGroup`, `RadioProps`, `RadioGroupProps`, `RadioOption`, `RadioValue`, `RadioInstance`, and `RadioGroupInstance` from `@cedar-design/ui-react/radio`. The component stylesheet is `@cedar-design/ui-react/radio/style`.

### Radio Props

Native form reset restores the uncontrolled default, keeps the accepted controlled value, and does not emit selection callbacks. Radio activation is skipped while an input method is composing text. In deferred editing mode, consecutive interactions in an open editor each use the latest draft, and canceling the editor discards queued click and keyboard events.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `RadioValue \| null` | `undefined` | Controlled standalone selection model. The input is checked when `modelValue` matches its own `value` |
| `defaultValue` | `RadioValue \| null` | `null` | Initial uncontrolled model value for a standalone radio |
| `value` | `RadioValue` | `true` | Option value (`string \| number \| boolean`) |
| `variant` | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` | Choose `'default'`, `'capsule'`, `'enclosed'`, or `'outline'` appearance |
| `size` | `ComponentSize` | `undefined` | Segment control size (`xs`–`xl`); inherits group or form when omitted |
| `status` | `SemanticStatus` | `undefined` | Semantic status color when checked; inherits group when omitted |
| `disabled` | `boolean` | `undefined` | Disables the control and makes it unavailable |
| `readOnly` | `boolean` | `undefined` | Makes the control read-only; read-only controls stay focusable and protect their selection |
| `error` | `boolean` | `undefined` | Applies error styling and `aria-invalid` |
| `name` | `string` | `-` | Native input `name`; inherits from the enclosing group when not overridden on the item |
| `form` | `string` | `-` | Native `form` attribute targeting the radio input |
| `required` | `boolean` | `-` | Native `required` attribute targeting the radio input |
| `ariaLabel` | `string` | `-` | Accessible name for the radio input (native `aria-label` is also supported). Provide an accessible name if the control has no visible label |
| `iconSize` | `number \| string` | `-` | Icon size in the `'radio'` appearance |
| `checkedColor` | `string` | `-` | Icon color when checked in the `'radio'` appearance |
| `uncheckedColor` | `string` | `-` | Icon color when unchecked in the `'radio'` appearance |
| `ripple` | `boolean` | `true` | Enables ripple feedback in the `'radio'` appearance |
| `uninjectGroupContext` | `boolean` | `false` | Opts out of an enclosing `Radio.Group` at mount so the radio manages its own state |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Editing mode for standalone radios; use `'click'` or `'dblclick'` for deferred popup editing |
| `open` | `boolean` | `undefined` | Controlled visibility of the deferred editor popup |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled visibility of the deferred editor popup |
| `popupContainer` | `string \| HTMLElement \| false` | `undefined` | Mounting target for the deferred editor popup (`false` renders inline) |
| `beforeCommit` | `CommitGuard<RadioValue \| null>` | `-` | Validation guard run before committing a deferred edit |
| `clearable` | `boolean` | `false` | Whether the deferred editor exposes a clear action |
| `emptyValue` | `(RadioValue \| null) \| (() => RadioValue \| null)` | `undefined` | Value written on clear (falls back to `defaultValue` when omitted) |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | Values treated as empty for read presentation and form empty-value detection |
| `readPretty` | `boolean` | `undefined` | Renders the read-only display view |
| `emptyText` | `string` | `'-'` | Fallback text displayed in read view when the value is empty |

### Radio Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { checked: boolean; disabled: boolean }) => ReactNode)` | Label content or state renderer; provide an accessible name if the control has no visible label |
| `renderRadio` | `(state: { checked: boolean; disabled: boolean }) => ReactNode` | Renders custom control content from the checked and disabled states in `'radio'` appearance |
| `checkedIcon` | `ReactNode` | Custom checked icon in `'radio'` appearance |
| `uncheckedIcon` | `ReactNode` | Custom unchecked icon in `'radio'` appearance |
| `renderRead` | `(value: RadioValue \| null, text: string) => ReactNode` | Customizes the read view presentation |

### Radio Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: RadioValue \| null) => void` | Emitted when the value updates, preceding `onChange` |
| `onChange` | `(value: RadioValue \| null, event?: Event) => void` | Emitted after `onValueChange`; receives the native event when available |
| `onOpenChange` | `(open: boolean) => void` | Emitted when the deferred editor popup opens or closes |

### Radio Instance Methods

`ref` (`RadioInstance`) exposes the following methods:

| Method | Signature | Description |
| --- | --- | --- |
| `select` | `() => void` | Selects this radio when enabled, writable, and not already checked |
| `focus` | `(options?: FocusOptions) => void` | Focuses the radio input (or focuses/opens the deferred editor) |
| `blur` | `() => void` | Blurs the radio input or deferred editor |

### Radio.Group Props

`Radio.Group` and `RadioGroup` refer to the same group component. Supply `options` or child `Radio` elements (a child can opt out at mount with `uninjectGroupContext`). Native form reset restores the uncontrolled default, keeps the accepted controlled value, keeps a choice owned by another `<form>` when a group spans multiple forms, and does not emit selection callbacks.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `RadioValue \| null` | `undefined` | Controlled selected value of the group |
| `defaultValue` | `RadioValue \| null` | `null` | Initial uncontrolled selected value of the group |
| `options` | `readonly ChoiceOptionInput[] \| ((query: string, context: { signal: AbortSignal }) => readonly ChoiceOptionInput[] \| Promise<readonly ChoiceOptionInput[]>)` | `-` | Accepts primitives, option records, or a loader receiving an empty query `""` and `{ signal }` |
| `fieldNames` | `ChoiceFieldNames` | `-` | Maps `value`, `label`, `disabled`, and `readonly` field names on option records |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout orientation of the group |
| `block` | `boolean` | `false` | Whether to stretch to the parent width; equal-width items in horizontal segmented variants |
| `size` | `ComponentSize` | `'md'` | Group size (inherits from form or global config when omitted, defaulting to `'md'`) |
| `status` | `SemanticStatus` | `undefined` | Semantic status color inherited by checked items |
| `variant` | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` | Appearance variant for radios in the group |
| `name` | `string` | `-` | Shared `name` applied to native radio inputs in the group unless overridden on an item |
| `disabled` | `boolean` | `undefined` | Disables all radios in the group |
| `readOnly` | `boolean` | `undefined` | Makes the group read-only |
| `error` | `boolean` | `undefined` | Marks the group as invalid |
| `ariaLabel` | `string` | `-` | Accessible name for the `radiogroup` element (native `aria-label` is also supported) |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Editing mode; use `'click'` or `'dblclick'` for deferred editing. Consecutive interactions in an open editor each use the latest draft, and canceling discards queued click and keyboard events |
| `open` | `boolean` | `undefined` | Controlled visibility of the deferred editor popup |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled visibility of the deferred editor popup |
| `popupContainer` | `string \| HTMLElement \| false` | `undefined` | Mounting target for the deferred editor popup |
| `beforeCommit` | `CommitGuard<RadioValue \| null>` | `-` | Validation guard run before committing a deferred edit |
| `clearable` | `boolean` | `false` | Whether the deferred editor exposes a clear action |
| `emptyValue` | `(RadioValue \| null) \| (() => RadioValue \| null)` | `undefined` | Value written on clear (falls back to `defaultValue` when omitted) |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | Values treated as empty |
| `readPretty` | `boolean` | `undefined` | Renders the read-only display view |
| `emptyText` | `string` | `'-'` | Fallback text displayed in read view when the value is empty |

### Radio.Group Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Child radio elements rendered when `options` is not provided |
| `renderLabel` | `(state: { data: RadioOption; checked: boolean }) => ReactNode` | Customizes option labels when rendering from `options` |
| `renderRadio` | `(state: { checked: boolean; disabled: boolean }) => ReactNode` | Customizes radio controls across the group in `'radio'` appearance |
| `renderRead` | `(value: RadioValue \| null, text: string) => ReactNode` | Customizes the read view presentation |

### Radio.Group Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: RadioValue \| null) => void` | Emitted when the selected value updates, preceding `onChange` |
| `onChange` | `(value: RadioValue \| null, event?: Event) => void` | Emitted after `onValueChange`; receives the native event when available |
| `onLoadError` | `(reason: unknown) => void` | Emitted when an `options` loader throws or rejects |
| `onOpenChange` | `(open: boolean) => void` | Emitted when the deferred editor popup opens or closes |
| `onKeyDown` | `(event: React.KeyboardEvent<HTMLDivElement>) => void` | Keydown handler on the group. Arrow keys, `Home`, and `End` navigate the group, with Left/Right following reading direction; calling `preventDefault()` stops built-in navigation. Activation and group navigation are skipped during IME composition. Arrow navigation skips radios disabled by a native `fieldset`, while enabled controls in its first `legend` remain available |

### Radio.Group Ref

In direct mode (not `readPretty` and `editMode="direct"`), `ref` (`RadioGroupInstance`) points to the root `HTMLDivElement`.
