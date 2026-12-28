## API

Import `Checkbox`, `CheckboxGroup`, `CheckboxValue`, `CheckboxInstance`, and `CheckboxGroupInstance` from `@cedar-design/ui-react/checkbox`. The component stylesheet is `@cedar-design/ui-react/checkbox/style`.

A native form reset restores uncontrolled defaults without emitting selection callbacks while controlled choices retain their accepted value. If group members belong to different forms, resetting one form restores only the options owned by that form.

### Checkbox Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `checked` | Controlled standalone model supporting a boolean (checked state) or an array collection (adding/removing this checkbox's `value`). Inside a group, `CheckboxGroup` owns the model. | `boolean \| CheckboxValue[] \| null` | - |
| `defaultChecked` | Initial uncontrolled standalone model. | `boolean \| CheckboxValue[] \| null` | `false` |
| `value` | Value represented by this checkbox in collection models or `CheckboxGroup`. | `CheckboxValue` (`string \| number \| boolean`) | `true` |
| `variant` | Visual variant; group setting takes precedence | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` |
| `size` | Segment control size (`xs`–`xl`); inherits group or form when omitted | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `undefined` |
| `status` | Semantic status color when checked; inherits group when omitted | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `indeterminate` | Mixed state; the native input owns its `checked` and `indeterminate` properties and returns to the committed state after a canceled native click. | `boolean` | `false` |
| `disabled` | Disables the checkbox; inherits group or form state when omitted. | `boolean` | - |
| `readOnly` | Makes the checkbox read-only while keeping the input focusable. | `boolean` | - |
| `uninjectGroupContext` | When `true` at mount, opts a child checkbox out of an enclosing `CheckboxGroup`. | `boolean` | `false` |
| `iconSize` | Custom checkbox icon size. | `number \| string` | - |
| `checkedColor` | Custom icon color when checked or indeterminate. | `string` | - |
| `uncheckedColor` | Custom icon color when unchecked. | `string` | - |
| `ripple` | Enables pointer ripple feedback. | `boolean` | `true` |
| `name` | Native `input` name; inherits the enclosing `CheckboxGroup`'s `name` when omitted. | `string` | - |
| `form` | Associates the input with an external `form` element by ID. | `string` | - |
| `required` | Native required attribute on the checkbox input. | `boolean` | - |
| `aria-label` | Native accessible name when visible text does not label the input. | `string` | - |
| `ariaLabel` | CamelCase alias for `aria-label`. | `string` | - |
| `editMode` | Editing presentation mode; `'click'` or `'dblclick'` opens a deferred popup editor. Consecutive interactions inside an open editor each build on the latest draft, and canceling the editor discards queued click and keyboard events. | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled open state of the deferred editor. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled open state of the deferred editor. | `boolean` | `false` |
| `popupContainer` | Mount target for the deferred editor (`false` renders inline). | `PopupContainer` | - |
| `beforeCommit` | Sync or async guard validating a delayed commit. | `FormBeforeFieldCommit<boolean \| CheckboxValue[] \| null>` | - |
| `clearable` | Enables clearing in field presentation. | `boolean` | `false` |
| `emptyValues` | Values treated as empty. | `readonly unknown[]` | - |
| `emptyValue` | Value emitted when clearing the field. | `boolean \| CheckboxValue[] \| null \| (() => boolean \| CheckboxValue[] \| null)` | - |
| `readPretty` | Enables read-pretty presentation. | `boolean` | - |
| `emptyText` | Fallback text shown for empty values in `readPretty` mode. | `string` | - |

### Checkbox Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { checked: boolean }) => ReactNode)` | Label content, or a render callback receiving the current `{ checked }` state. |
| `renderCheckbox` | `(state: { checked: boolean; disabled: boolean; indeterminate: boolean }) => ReactNode` | Replaces the visible checkbox control; provide an accessible name when replacing the visible label. |
| `checkedIcon` | `ReactNode` | Custom icon rendered when checked. |
| `uncheckedIcon` | `ReactNode` | Custom icon rendered when unchecked. |
| `indeterminateIcon` | `ReactNode` | Custom icon rendered when indeterminate. |
| `renderRead` | `(value: boolean \| CheckboxValue[] \| null, text: string) => ReactNode` | Custom renderer for `readPretty` mode. |

### Checkbox Events

While an input method (IME) is composing text, the IME handles `Enter` and `Space` without toggling the checkbox.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(checked: boolean \| CheckboxValue[] \| null) => void` | Runs before `onChange` with the proposed model value. |
| `onChange` | `(checked: boolean \| CheckboxValue[] \| null, event?: Event) => void` | Reports model changes along with the originating native event when available. |
| `onOpenChange` | `(open: boolean) => void` | Fires when the deferred editor visibility changes. |

### Checkbox Methods

Access instance methods through `ref` (`CheckboxInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `toggle` | `(checked?: boolean) => void` | Toggles the checkbox or sets it to an explicit boolean state. |
| `focus` | `(options?: FocusOptions) => void` | Focuses the underlying checkbox input. |
| `blur` | `() => void` | Blurs the underlying checkbox input. |

### CheckboxGroup Props

`Checkbox.Group` and `CheckboxGroup` refer to the same group component; supply `options` or child `Checkbox` elements.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled array of selected values. | `CheckboxValue[] \| null` | - |
| `defaultValue` | Initial uncontrolled array of selected values. | `CheckboxValue[]` | `[]` |
| `max` | Upper limit on the number of selected items (non-negative integer). | `number` | - |
| `variant` | Group visual variant | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` |
| `size` | Group segment size (`xs`–`xl`); inherits form when omitted | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `undefined` |
| `status` | Semantic status color inherited by checked items | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `orientation` | Horizontal or vertical layout orientation. | `'horizontal' \| 'vertical'` | - |
| `block` | Whether to stretch to the parent width; equal-width items in horizontal segmented variants. | `boolean` | `false` |
| `options` | Accepts primitives, option records, or an async loader receiving `""` and `{ signal }`. | `ChoiceOptions` | - |
| `fieldNames` | Maps custom keys for `value`, `label`, `disabled`, `readonly`, and `indeterminate`. | `ChoiceFieldNames` | - |
| `disabled` | Disables all group options; inherits form state when omitted. | `boolean` | - |
| `readOnly` | Makes all group options read-only; inherits form state when omitted. | `boolean` | - |
| `name` | Shared native `name` inherited by child checkboxes without their own `name`. | `string` | - |
| `aria-label` | Accessible label on the group root element. | `string` | - |
| `ariaLabel` | CamelCase alias for `aria-label`. | `string` | - |
| `editMode` | Editing presentation mode for the group field. | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled open state of the deferred editor. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled open state of the deferred editor. | `boolean` | `false` |
| `popupContainer` | Mount target for the deferred editor. | `PopupContainer` | - |
| `beforeCommit` | Validation guard for delayed commits. | `FormBeforeFieldCommit<CheckboxValue[] \| null>` | - |
| `clearable` | Enables clearing in field presentation. | `boolean` | `false` |
| `emptyValues` | Values treated as empty. | `readonly unknown[]` | - |
| `emptyValue` | Value emitted when clearing the group. | `CheckboxValue[] \| null \| (() => CheckboxValue[] \| null)` | - |
| `readPretty` | Enables read-pretty presentation. | `boolean` | - |
| `emptyText` | Fallback text shown for empty values in `readPretty` mode. | `string` | - |

### CheckboxGroup Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Explicit child `Checkbox` elements. |
| `renderLabel` | `(state: { data: CheckboxOption; checked: boolean }) => ReactNode` | Customizes option labels using option `data` and `checked` state. |
| `renderCheckbox` | `(state: { checked: boolean; disabled: boolean; indeterminate: boolean }) => ReactNode` | Replaces the control appearance of each checkbox in the group. |
| `renderRead` | `(value: CheckboxValue[] \| null, text: string) => ReactNode` | Custom renderer for `readPretty` presentation. |

### CheckboxGroup Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: CheckboxValue[] \| null) => void` | Emits proposed array updates before `onChange`. |
| `onChange` | `(value: CheckboxValue[] \| null, event?: Event) => void` | Reports group selection updates along with any originating native event. |
| `onLoadError` | `(error: unknown) => void` | Fires when an async `options` loader fails. |
| `onOpenChange` | `(open: boolean) => void` | Fires when the group's deferred editor visibility changes. |

### CheckboxGroup Methods

Access bulk selection methods through `ref` (`CheckboxGroupInstance`). In controlled mode, the owner decides whether to accept the proposed array.

| Method | Signature | Description |
| --- | --- | --- |
| `checkAll` | `() => CheckboxValue[]` | Selects all editable candidates and returns the proposed array, respecting `max` and preserving disabled or read-only selections. |
| `inverseAll` | `() => CheckboxValue[]` | Inverts all editable candidates and returns the proposed array, respecting `max` and preserving disabled or read-only selections. |

## Types

```ts
import {
  CheckboxGroup,
  Checkbox,
  type CheckboxExpose,
  type CheckboxGroupExpose,
  type CheckboxGroupInstance,
  type CheckboxGroupProps,
  type CheckboxGroupSlots,
  type CheckboxInstance,
  type CheckboxOption,
  type CheckboxProps,
  type CheckboxSlots,
  type CheckboxValue,
  type CheckboxVariant,
  type ChoiceFieldNames,
} from '@cedar-design/ui-react'
```

```ts
export type CheckboxValue = string | number | boolean
export type CheckboxVariant = (typeof checkboxVariants)[number]
export type CheckboxInstance = CheckboxExpose
export type CheckboxGroupInstance = CheckboxGroupExpose
```

## CSS Variables

Built-in CSS transitions follow `prefers-reduced-motion: reduce`. Removing transitions does not change final visibility, selected/expanded state or event semantics. Applications control custom animations inside slots.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                   | Default / condition                       | Affected styles                                     |
| ------------------------------------------ | ----------------------------------------- | --------------------------------------------------- |
| `--c-checkbox-action-padding`              | `5px`                                     | `padding`                                           |
| `--c-checkbox-animation-duration`          | `var(--c-sys-motion-duration-slow)`       | `transition`                                        |
| `--c-checkbox-control-background-color`    | `var(--c-sys-color-surface-default)`      | `background-color`                                  |
| `--c-checkbox-control-border-radius`       | `var(--c-sys-radius-sm)`                  | `border-radius`                                     |
| `--c-checkbox-control-border-width`        | `var(--c-sys-border-width)`               | `border`                                            |
| `--c-checkbox-control-color`               | `var(--c-sys-color-border-default)`       | `border-color`, `color`                             |
| `--c-checkbox-control-color-checked`       | `var(--c-sys-color-accent)`               | `background`, `border-color`, `color`               |
| `--c-checkbox-control-color-disabled`      | `var(--c-sys-color-content-disabled)`     | `color`                                             |
| `--c-checkbox-control-color-error`         | `var(--c-sys-color-content-danger)`       | Component styling                                   |
| `--c-checkbox-control-size`                | `14px`                                    | `height`, `width`                                   |
| `--c-checkbox-group-gap`                   | `var(--c-sys-space-6)`                    | `gap`                                               |
| `--c-checkbox-label-font-size`             | `var(--c-sys-font-size-md)`               | `font-size`                                         |
| `--c-checkbox-label-gap`                   | `var(--c-sys-space-4)`                    | `margin-inline-start`                               |
| `--c-checkbox-label-text-color`            | `var(--c-sys-color-content-primary)`      | `color`                                             |
| `--c-checkbox-label-text-color-disabled`   | `var(--c-sys-color-content-disabled)`     | `color`                                             |
| `--c-checkbox-mark-color`                  | `var(--c-sys-color-surface-default)`      | `background-color`, `color`                         |
| `--c-checkbox-outline-border-radius`       | `var(--c-sys-control-border-radius)`             | `border-radius`                                     |
| `--c-checkbox-segment-border-radius`       | `var(--c-sys-control-border-radius)`             | `border-radius`                                     |
| `--c-checkbox-status-danger-color`         | `var(--c-sys-color-status-danger)`        | `background`, `border-color`, `box-shadow`, `color` |
| `--c-checkbox-status-danger-text-color`    | `var(--c-sys-color-content-on-danger)`    | `background-color`, `color`                         |
| `--c-checkbox-status-default-color`        | `var(--c-sys-color-status-default)`       | `background`, `border-color`, `color`               |
| `--c-checkbox-status-default-text-color`   | `var(--c-sys-color-content-on-default)`   | `background-color`, `color`                         |
| `--c-checkbox-status-info-color`           | `var(--c-sys-color-status-info)`          | `background`, `border-color`, `color`               |
| `--c-checkbox-status-info-text-color`      | `var(--c-sys-color-content-on-info)`      | `background-color`, `color`                         |
| `--c-checkbox-status-primary-color`        | `var(--c-sys-color-action-primary)`       | `background`, `border-color`, `color`               |
| `--c-checkbox-status-primary-text-color`   | `var(--c-sys-color-content-on-action)`    | `background-color`, `color`                         |
| `--c-checkbox-status-secondary-color`      | `var(--c-sys-color-status-secondary)`     | `background`, `border-color`, `color`               |
| `--c-checkbox-status-secondary-text-color` | `var(--c-sys-color-content-on-secondary)` | `background-color`, `color`                         |
| `--c-checkbox-status-success-color`        | `var(--c-sys-color-status-success)`       | `background`, `border-color`, `color`               |
| `--c-checkbox-status-success-text-color`   | `var(--c-sys-color-content-on-success)`   | `background-color`, `color`                         |
| `--c-checkbox-status-tertiary-color`       | `var(--c-sys-color-status-tertiary)`      | `background`, `border-color`, `color`               |
| `--c-checkbox-status-tertiary-text-color`  | `var(--c-sys-color-content-on-tertiary)`  | `background-color`, `color`                         |
| `--c-checkbox-status-warning-color`        | `var(--c-sys-color-status-warning)`       | `background`, `border-color`, `color`               |
| `--c-checkbox-status-warning-text-color`   | `var(--c-sys-color-content-on-warning)`   | `background-color`, `color`                         |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-checkbox-action-padding: 5px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
