## Checkbox API

Import `Checkbox`, `CheckboxGroup`, `CheckboxValue`, `CheckboxInstance`, and `CheckboxGroupInstance` from `@cedar-design/ui-react/checkbox`. The component stylesheet is `@cedar-design/ui-react/checkbox/style`.

A native form reset restores uncontrolled defaults without emitting selection callbacks while controlled choices retain their accepted value. If group members belong to different forms, resetting one form restores only the options owned by that form.

### Checkbox Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` | `boolean \| CheckboxValue[] \| null` | - | Controlled standalone model supporting a boolean (checked state) or an array collection (adding/removing this checkbox's `value`). Inside a group, `CheckboxGroup` owns the model. |
| `defaultChecked` | `boolean \| CheckboxValue[] \| null` | `false` | Initial uncontrolled standalone model. |
| `value` | `CheckboxValue` (`string \| number \| boolean`) | `true` | Value represented by this checkbox in collection models or `CheckboxGroup`. |
| `variant` | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` | Visual variant; group setting takes precedence |
| `size` | `ComponentSize` | `undefined` | Segment control size (`xs`–`xl`); inherits group or form when omitted |
| `status` | `SemanticStatus` | `undefined` | Semantic status color when checked; inherits group when omitted |
| `indeterminate` | `boolean` | `false` | Mixed state; the native input owns its `checked` and `indeterminate` properties and returns to the committed state after a canceled native click. |
| `disabled` | `boolean` | - | Disables the checkbox; inherits group or form state when omitted. |
| `readOnly` | `boolean` | - | Makes the checkbox read-only while keeping the input focusable. |
| `error` | `boolean` | - | Displays error styling on the checkbox. |
| `uninjectGroupContext` | `boolean` | `false` | When `true` at mount, opts a child checkbox out of an enclosing `CheckboxGroup`. |
| `iconSize` | `number \| string` | - | Custom checkbox icon size. |
| `checkedColor` | `string` | - | Custom icon color when checked or indeterminate. |
| `uncheckedColor` | `string` | - | Custom icon color when unchecked. |
| `ripple` | `boolean` | `true` | Enables pointer ripple feedback. |
| `name` | `string` | - | Native `input` name; inherits the enclosing `CheckboxGroup`'s `name` when omitted. |
| `form` | `string` | - | Associates the input with an external `form` element by ID. |
| `required` | `boolean` | - | Native required attribute on the checkbox input. |
| `aria-label` | `string` | - | Native accessible name when visible text does not label the input. |
| `ariaLabel` | `string` | - | CamelCase alias for `aria-label`. |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Editing presentation mode; `'click'` or `'dblclick'` opens a deferred popup editor. Consecutive interactions inside an open editor each build on the latest draft, and canceling the editor discards queued click and keyboard events. |
| `open` | `boolean` | - | Controlled open state of the deferred editor. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled open state of the deferred editor. |
| `popupContainer` | `PopupContainer` | - | Mount target for the deferred editor (`false` renders inline). |
| `beforeCommit` | `BeforeFieldCommit<boolean \| CheckboxValue[] \| null>` | - | Sync or async guard validating a delayed commit. |
| `clearable` | `boolean` | `false` | Enables clearing in field presentation. |
| `emptyValues` | `readonly unknown[]` | - | Values treated as empty. |
| `emptyValue` | `boolean \| CheckboxValue[] \| null \| (() => boolean \| CheckboxValue[] \| null)` | - | Value emitted when clearing the field. |
| `readPretty` | `boolean` | - | Enables read-pretty presentation. |
| `emptyText` | `string` | - | Fallback text shown for empty values in `readPretty` mode. |

### Checkbox Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { checked: boolean }) => ReactNode)` | Label content, or a render callback receiving the current `{ checked }` state. |
| `renderCheckbox` | `(state: { checked: boolean; disabled: boolean; indeterminate: boolean }) => ReactNode` | Replaces the visible checkbox control; provide an accessible name when replacing the visible label. |
| `checkedIcon` | `ReactNode` | Custom icon rendered when checked. |
| `uncheckedIcon` | `ReactNode` | Custom icon rendered when unchecked. |
| `indeterminateIcon` | `ReactNode` | Custom icon rendered when indeterminate. |
| `renderRead` | `(value: boolean \| CheckboxValue[] \| null, text: string) => ReactNode` | Custom renderer for `readPretty` mode. |

### Checkbox Event Callbacks

While an input method (IME) is composing text, the IME handles `Enter` and `Space` without toggling the checkbox.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(checked: boolean \| CheckboxValue[] \| null) => void` | Runs before `onChange` with the proposed model value. |
| `onChange` | `(checked: boolean \| CheckboxValue[] \| null, event?: Event) => void` | Reports model changes along with the originating native event when available. |
| `onOpenChange` | `(open: boolean) => void` | Fires when the deferred editor visibility changes. |

### Checkbox Instance Methods

Access instance methods through `ref` (`CheckboxInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `toggle` | `(checked?: boolean) => void` | Toggles the checkbox or sets it to an explicit boolean state. |
| `focus` | `(options?: FocusOptions) => void` | Focuses the underlying checkbox input. |
| `blur` | `() => void` | Blurs the underlying checkbox input. |

### CheckboxGroup Props

`Checkbox.Group` and `CheckboxGroup` refer to the same group component; supply `options` or child `Checkbox` elements.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `CheckboxValue[] \| null` | - | Controlled array of selected values. |
| `defaultValue` | `CheckboxValue[]` | `[]` | Initial uncontrolled array of selected values. |
| `max` | `number` | - | Upper limit on the number of selected items (non-negative integer). |
| `variant` | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` | Group visual variant |
| `size` | `ComponentSize` | `undefined` | Group segment size (`xs`–`xl`); inherits form when omitted |
| `status` | `SemanticStatus` | `undefined` | Semantic status color inherited by checked items |
| `orientation` | `'horizontal' \| 'vertical'` | - | Horizontal or vertical layout orientation. |
| `block` | `boolean` | `false` | Whether to stretch to the parent width; equal-width items in horizontal segmented variants. |
| `options` | `ChoiceOptions` | - | Accepts primitives, option records, or an async loader receiving `""` and `{ signal }`. |
| `fieldNames` | `ChoiceFieldNames` | - | Maps custom keys for `value`, `label`, `disabled`, `readonly`, and `indeterminate`. |
| `disabled` | `boolean` | - | Disables all group options; inherits form state when omitted. |
| `readOnly` | `boolean` | - | Makes all group options read-only; inherits form state when omitted. |
| `error` | `boolean` | - | Applies error styling across the group. |
| `name` | `string` | - | Shared native `name` inherited by child checkboxes without their own `name`. |
| `aria-label` | `string` | - | Accessible label on the group root element. |
| `ariaLabel` | `string` | - | CamelCase alias for `aria-label`. |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Editing presentation mode for the group field. |
| `open` | `boolean` | - | Controlled open state of the deferred editor. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled open state of the deferred editor. |
| `popupContainer` | `PopupContainer` | - | Mount target for the deferred editor. |
| `beforeCommit` | `BeforeFieldCommit<CheckboxValue[] \| null>` | - | Validation guard for delayed commits. |
| `clearable` | `boolean` | `false` | Enables clearing in field presentation. |
| `emptyValues` | `readonly unknown[]` | - | Values treated as empty. |
| `emptyValue` | `CheckboxValue[] \| null \| (() => CheckboxValue[] \| null)` | - | Value emitted when clearing the group. |
| `readPretty` | `boolean` | - | Enables read-pretty presentation. |
| `emptyText` | `string` | - | Fallback text shown for empty values in `readPretty` mode. |

### CheckboxGroup Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Explicit child `Checkbox` elements. |
| `renderLabel` | `(state: { data: CheckboxOption; checked: boolean }) => ReactNode` | Customizes option labels using option `data` and `checked` state. |
| `renderCheckbox` | `(state: { checked: boolean; disabled: boolean; indeterminate: boolean }) => ReactNode` | Replaces the control appearance of each checkbox in the group. |
| `renderRead` | `(value: CheckboxValue[] \| null, text: string) => ReactNode` | Custom renderer for `readPretty` presentation. |

### CheckboxGroup Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: CheckboxValue[] \| null) => void` | Emits proposed array updates before `onChange`. |
| `onChange` | `(value: CheckboxValue[] \| null, event?: Event) => void` | Reports group selection updates along with any originating native event. |
| `onLoadError` | `(error: unknown) => void` | Fires when an async `options` loader fails. |
| `onOpenChange` | `(open: boolean) => void` | Fires when the group's deferred editor visibility changes. |

### CheckboxGroup Instance Methods

Access bulk selection methods through `ref` (`CheckboxGroupInstance`). In controlled mode, the owner decides whether to accept the proposed array.

| Method | Signature | Description |
| --- | --- | --- |
| `checkAll` | `() => CheckboxValue[]` | Selects all editable candidates and returns the proposed array, respecting `max` and preserving disabled or read-only selections. |
| `inverseAll` | `() => CheckboxValue[]` | Inverts all editable candidates and returns the proposed array, respecting `max` and preserving disabled or read-only selections. |
