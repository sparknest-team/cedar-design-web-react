## API

Import `Radio`, `RadioGroup`, `RadioProps`, `RadioGroupProps`, `RadioOption`, `RadioValue`, `RadioInstance`, and `RadioGroupInstance` from `@cedar-design/ui-react/radio`. The component stylesheet is `@cedar-design/ui-react/radio/style`.

### Radio Props

Native form reset restores the uncontrolled default, keeps the accepted controlled value, and does not emit selection callbacks. Radio activation is skipped while an input method is composing text. In deferred editing mode, consecutive interactions in an open editor each use the latest draft, and canceling the editor discards queued click and keyboard events.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `modelValue` | Controlled standalone selection model. The input is checked when `modelValue` matches its own `value` | `RadioValue \| null` | `undefined` |
| `defaultValue` | Initial uncontrolled model value for a standalone radio | `RadioValue \| null` | `null` |
| `value` | Option value (`string \| number \| boolean`) | `RadioValue` | `true` |
| `variant` | Choose `'default'`, `'capsule'`, `'enclosed'`, or `'outline'` appearance | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` |
| `size` | Segment control size (`xs`–`xl`); inherits group or form when omitted | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `undefined` |
| `status` | Semantic status color when checked; inherits group when omitted | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `disabled` | Disables the control and makes it unavailable | `boolean` | `undefined` |
| `readOnly` | Makes the control read-only; read-only controls stay focusable and protect their selection | `boolean` | `undefined` |
| `name` | Native input `name`; inherits from the enclosing group when not overridden on the item | `string` | `-` |
| `form` | Native `form` attribute targeting the radio input | `string` | `-` |
| `required` | Native `required` attribute targeting the radio input | `boolean` | `-` |
| `ariaLabel` | Accessible name for the radio input (native `aria-label` is also supported). Provide an accessible name if the control has no visible label | `string` | `-` |
| `iconSize` | Icon size in the `'radio'` appearance | `number \| string` | `-` |
| `checkedColor` | Icon color when checked in the `'radio'` appearance | `string` | `-` |
| `uncheckedColor` | Icon color when unchecked in the `'radio'` appearance | `string` | `-` |
| `ripple` | Enables ripple feedback in the `'radio'` appearance | `boolean` | `true` |
| `uninjectGroupContext` | Opts out of an enclosing `Radio.Group` at mount so the radio manages its own state | `boolean` | `false` |
| `editMode` | Editing mode for standalone radios; use `'click'` or `'dblclick'` for deferred popup editing | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled visibility of the deferred editor popup | `boolean` | `undefined` |
| `defaultOpen` | Initial uncontrolled visibility of the deferred editor popup | `boolean` | `false` |
| `popupContainer` | Mounting target for the deferred editor popup (`false` renders inline) | `string \| HTMLElement \| false` | `undefined` |
| `beforeCommit` | Validation guard run before committing a deferred edit | `CommitGuard<RadioValue \| null>` | `-` |
| `clearable` | Whether the deferred editor exposes a clear action | `boolean` | `false` |
| `emptyValue` | Value written on clear (falls back to `defaultValue` when omitted) | `(RadioValue \| null) \| (() => RadioValue \| null)` | `undefined` |
| `emptyValues` | Values treated as empty for read presentation and form empty-value detection | `readonly unknown[]` | `[null, undefined, '']` |
| `readPretty` | Renders the read-only display view | `boolean` | `undefined` |
| `emptyText` | Fallback text displayed in read view when the value is empty | `string` | `'-'` |

### Radio Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { checked: boolean; disabled: boolean }) => ReactNode)` | Label content or state renderer; provide an accessible name if the control has no visible label |
| `renderRadio` | `(state: { checked: boolean; disabled: boolean }) => ReactNode` | Renders custom control content from the checked and disabled states in `'radio'` appearance |
| `checkedIcon` | `ReactNode` | Custom checked icon in `'radio'` appearance |
| `uncheckedIcon` | `ReactNode` | Custom unchecked icon in `'radio'` appearance |
| `renderRead` | `(value: RadioValue \| null, text: string) => ReactNode` | Customizes the read view presentation |

### Radio Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: RadioValue \| null) => void` | Emitted when the value updates, preceding `onChange` |
| `onChange` | `(value: RadioValue \| null, event?: Event) => void` | Emitted after `onValueChange`; receives the native event when available |
| `onOpenChange` | `(open: boolean) => void` | Emitted when the deferred editor popup opens or closes |

### Radio Methods

`ref` (`RadioInstance`) exposes the following methods:

| Method | Signature | Description |
| --- | --- | --- |
| `select` | `() => void` | Selects this radio when enabled, writable, and not already checked |
| `focus` | `(options?: FocusOptions) => void` | Focuses the radio input (or focuses/opens the deferred editor) |
| `blur` | `() => void` | Blurs the radio input or deferred editor |

### RadioGroup Props

`Radio.Group` and `RadioGroup` refer to the same group component. Supply `options` or child `Radio` elements (a child can opt out at mount with `uninjectGroupContext`). Native form reset restores the uncontrolled default, keeps the accepted controlled value, keeps a choice owned by another `<form>` when a group spans multiple forms, and does not emit selection callbacks.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled selected value of the group | `RadioValue \| null` | `undefined` |
| `defaultValue` | Initial uncontrolled selected value of the group | `RadioValue \| null` | `null` |
| `options` | Accepts primitives, option records, or a loader receiving an empty query `""` and `{ signal }` | `readonly ChoiceOptionInput[] \| ((query: string, context: { signal: AbortSignal }) => readonly ChoiceOptionInput[] \| Promise<readonly ChoiceOptionInput[]>)` | `-` |
| `fieldNames` | Maps `value`, `label`, `disabled`, and `readonly` field names on option records | `ChoiceFieldNames` | `-` |
| `orientation` | Layout orientation of the group | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `block` | Whether to stretch to the parent width; equal-width items in horizontal segmented variants | `boolean` | `false` |
| `size` | Group size (inherits from form or global config when omitted, defaulting to `'md'`) | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `status` | Semantic status color inherited by checked items | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `variant` | Appearance variant for radios in the group | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` |
| `name` | Shared `name` applied to native radio inputs in the group unless overridden on an item | `string` | `-` |
| `disabled` | Disables all radios in the group | `boolean` | `undefined` |
| `readOnly` | Makes the group read-only | `boolean` | `undefined` |
| `ariaLabel` | Accessible name for the `radiogroup` element (native `aria-label` is also supported) | `string` | `-` |
| `editMode` | Editing mode; use `'click'` or `'dblclick'` for deferred editing. Consecutive interactions in an open editor each use the latest draft, and canceling discards queued click and keyboard events | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled visibility of the deferred editor popup | `boolean` | `undefined` |
| `defaultOpen` | Initial uncontrolled visibility of the deferred editor popup | `boolean` | `false` |
| `popupContainer` | Mounting target for the deferred editor popup | `string \| HTMLElement \| false` | `undefined` |
| `beforeCommit` | Validation guard run before committing a deferred edit | `CommitGuard<RadioValue \| null>` | `-` |
| `clearable` | Whether the deferred editor exposes a clear action | `boolean` | `false` |
| `emptyValue` | Value written on clear (falls back to `defaultValue` when omitted) | `(RadioValue \| null) \| (() => RadioValue \| null)` | `undefined` |
| `emptyValues` | Values treated as empty | `readonly unknown[]` | `[null, undefined, '']` |
| `readPretty` | Renders the read-only display view | `boolean` | `undefined` |
| `emptyText` | Fallback text displayed in read view when the value is empty | `string` | `'-'` |

### RadioGroup Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Child radio elements rendered when `options` is not provided |
| `renderLabel` | `(state: { data: RadioOption; checked: boolean }) => ReactNode` | Customizes option labels when rendering from `options` |
| `renderRadio` | `(state: { checked: boolean; disabled: boolean }) => ReactNode` | Customizes radio controls across the group in `'radio'` appearance |
| `renderRead` | `(value: RadioValue \| null, text: string) => ReactNode` | Customizes the read view presentation |

### RadioGroup Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: RadioValue \| null) => void` | Emitted when the selected value updates, preceding `onChange` |
| `onChange` | `(value: RadioValue \| null, event?: Event) => void` | Emitted after `onValueChange`; receives the native event when available |
| `onLoadError` | `(reason: unknown) => void` | Emitted when an `options` loader throws or rejects |
| `onOpenChange` | `(open: boolean) => void` | Emitted when the deferred editor popup opens or closes |
| `onKeyDown` | `(event: React.KeyboardEvent<HTMLDivElement>) => void` | Keydown handler on the group. Arrow keys, `Home`, and `End` navigate the group, with Left/Right following reading direction; calling `preventDefault()` stops built-in navigation. Activation and group navigation are skipped during IME composition. Arrow navigation skips radios disabled by a native `fieldset`, while enabled controls in its first `legend` remain available |

### RadioGroup Methods

In direct mode (not `readPretty` and `editMode="direct"`), `ref` (`RadioGroupInstance`) points to the root `HTMLDivElement`.

## Types

```ts
import {
  RadioGroup,
  Radio,
  type RadioEmits,
  type RadioExpose,
  type RadioGroupEmits,
  type RadioGroupInstance,
  type RadioGroupProps,
  type RadioGroupSlots,
  type RadioInstance,
  type RadioOption,
  type RadioProps,
  type RadioSlots,
  type RadioValue,
  type RadioVariant,
} from '@cedar-design/ui-react'
```

```ts
export type RadioValue = string | number | boolean
export type RadioVariant = (typeof radioVariants)[number]
export type RadioInstance = RadioExpose
export type RadioGroupInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                      | Default / condition                                                                   | Affected styles                                                                                                                                                                                                                             |
| --------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--c-radio-action-padding`                    | `calc((var(--c-internal-radio-mask-height) / 2) - (var(--c-radio-control-size) / 2))` | `padding`                                                                                                                                                                                                                                   |
| `--c-radio-animation-duration`                | `var(--c-sys-motion-duration-slow)`                                                   | `transition`                                                                                                                                                                                                                                |
| `--c-radio-control-background-color`          | `var(--c-sys-color-surface-default)`                                                  | `background`                                                                                                                                                                                                                                |
| `--c-radio-control-border-width`              | `2px`                                                                                 | `border`                                                                                                                                                                                                                                    |
| `--c-radio-control-color`                     | `var(--c-sys-color-border-default)`                                                   | `border-color`, `color`                                                                                                                                                                                                                     |
| `--c-radio-control-color-checked`             | `var(--c-sys-color-accent)`                                                           | `background`, `border-color`, `color`                                                                                                                                                                                                       |
| `--c-radio-control-color-disabled`            | `var(--c-sys-color-content-disabled)`                                                 | `color`                                                                                                                                                                                                                                     |
| `--c-radio-control-color-error`               | `var(--c-sys-color-content-danger)`                                                   | Component styling                                                                                                                                                                                                                           |
| `--c-radio-control-size`                      | `14px`                                                                                | `font-size`, `height`, `padding`, `width`                                                                                                                                                                                                   |
| `--c-radio-group-gap`                         | `var(--c-sys-space-7)`                                                                | `gap`                                                                                                                                                                                                                                       |
| `--c-radio-label-font-size`                   | `var(--c-sys-font-size-md)`                                                           | `font-size`                                                                                                                                                                                                                                 |
| `--c-radio-label-gap`                         | `var(--c-sys-space-4)`                                                                | `margin-inline-start`                                                                                                                                                                                                                       |
| `--c-radio-label-text-color`                  | `var(--c-sys-color-content-primary)`                                                  | `color`                                                                                                                                                                                                                                     |
| `--c-radio-label-text-color-disabled`         | `var(--c-sys-color-content-disabled)`                                                 | `color`                                                                                                                                                                                                                                     |
| `--c-radio-outline-border-radius`             | `var(--c-sys-control-border-radius)`                                                         | `border-bottom-left-radius`, `border-bottom-right-radius`, `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-top-left-radius`, `border-top-right-radius` |
| `--c-radio-segment-border-radius`             | `var(--c-sys-control-border-radius)`                                                         | `border-radius`                                                                                                                                                                                                                             |
| `--c-radio-status-danger-background-color`    | `var(--c-radio-status-danger-color)`                                                  | `background`                                                                                                                                                                                                                                |
| `--c-radio-status-danger-color`               | `var(--c-sys-color-status-danger)`                                                    | `background`, `border-color`, `box-shadow`, `color`                                                                                                                                                                                         |
| `--c-radio-status-danger-text-color`          | `var(--c-sys-color-content-on-danger)`                                                | `color`                                                                                                                                                                                                                                     |
| `--c-radio-status-default-background-color`   | `var(--c-radio-status-default-color)`                                                 | `background`                                                                                                                                                                                                                                |
| `--c-radio-status-default-color`              | `var(--c-sys-color-status-default)`                                                   | `background`, `border-color`, `color`                                                                                                                                                                                                       |
| `--c-radio-status-default-text-color`         | `var(--c-sys-color-content-on-default)`                                               | `color`                                                                                                                                                                                                                                     |
| `--c-radio-status-info-background-color`      | `var(--c-radio-status-info-color)`                                                    | `background`                                                                                                                                                                                                                                |
| `--c-radio-status-info-color`                 | `var(--c-sys-color-status-info)`                                                      | `background`, `border-color`, `color`                                                                                                                                                                                                       |
| `--c-radio-status-info-text-color`            | `var(--c-sys-color-content-on-info)`                                                  | `color`                                                                                                                                                                                                                                     |
| `--c-radio-status-primary-background-color`   | `var(--c-radio-status-primary-color)`                                                 | `background`                                                                                                                                                                                                                                |
| `--c-radio-status-primary-color`              | `var(--c-sys-color-action-primary)`                                                   | `background`, `border-color`, `color`                                                                                                                                                                                                       |
| `--c-radio-status-primary-text-color`         | `var(--c-sys-color-content-on-action)`                                                | `color`                                                                                                                                                                                                                                     |
| `--c-radio-status-secondary-background-color` | `var(--c-radio-status-secondary-color)`                                               | `background`                                                                                                                                                                                                                                |
| `--c-radio-status-secondary-color`            | `var(--c-sys-color-status-secondary)`                                                 | `background`, `border-color`, `color`                                                                                                                                                                                                       |
| `--c-radio-status-secondary-text-color`       | `var(--c-sys-color-content-on-secondary)`                                             | `color`                                                                                                                                                                                                                                     |
| `--c-radio-status-success-background-color`   | `var(--c-radio-status-success-color)`                                                 | `background`                                                                                                                                                                                                                                |
| `--c-radio-status-success-color`              | `var(--c-sys-color-status-success)`                                                   | `background`, `border-color`, `color`                                                                                                                                                                                                       |
| `--c-radio-status-success-text-color`         | `var(--c-sys-color-content-on-success)`                                               | `color`                                                                                                                                                                                                                                     |
| `--c-radio-status-tertiary-background-color`  | `var(--c-radio-status-tertiary-color)`                                                | `background`                                                                                                                                                                                                                                |
| `--c-radio-status-tertiary-color`             | `var(--c-sys-color-status-tertiary)`                                                  | `background`, `border-color`, `color`                                                                                                                                                                                                       |
| `--c-radio-status-tertiary-text-color`        | `var(--c-sys-color-content-on-tertiary)`                                              | `color`                                                                                                                                                                                                                                     |
| `--c-radio-status-warning-background-color`   | `var(--c-radio-status-warning-color)`                                                 | `background`                                                                                                                                                                                                                                |
| `--c-radio-status-warning-color`              | `var(--c-sys-color-status-warning)`                                                   | `background`, `border-color`, `color`                                                                                                                                                                                                       |
| `--c-radio-status-warning-text-color`         | `var(--c-sys-color-content-on-warning)`                                               | `color`                                                                                                                                                                                                                                     |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-radio-action-padding: calc((var(--c-internal-radio-mask-height) / 2) - (var(--c-radio-control-size) / 2));
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
