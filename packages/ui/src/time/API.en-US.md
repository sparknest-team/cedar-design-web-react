## API

Import `Time`, `TimePicker`, `TimeProps`, `TimePickerProps`, `TimeInstance`, `TimePickerInstance`, `TimeModelValue`, `TimeValue`, `TimeStep`, and `TimeDisabledRules` from `@cedar-design/ui-react/time`. Import `@cedar-design/ui-react/time/style` for the component styles.

Supplying the `value` prop on the field opts into controlled mode, even when its value is `undefined`. Omit `value` and set `defaultValue` for an uncontrolled field. In a short viewport, the time panel scrolls internally while keeping its action buttons visible.

### Time Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled time value (`string \| number \| Date \| null \| undefined`); passing `value` activates controlled mode even when `undefined`. | `TimeModelValue` | `-` |
| `defaultValue` | Initial time value in uncontrolled mode (`string \| number \| Date`). | `TimeValue` | `-` |
| `placeholder` | Input placeholder text. | `string` | `-` |
| `format` | Time display and output format (defaults to `'hh:mm:ss a'` when `use12Hours` is enabled). | `string` | `'HH:mm:ss'` |
| `defaultFormat` | Fallback format used when `format` is omitted. | `string` | `-` |
| `use12Hours` | Enables 12-hour clock presentation. | `boolean` | `false` |
| `step` | Hour, minute, and second increments (`{ hour?: number; minute?: number; second?: number }`). | `TimeStep` | `-` |
| `min` | Inclusive minimum selectable time bound (e.g. `'09:00:00'`). | `string` | `-` |
| `max` | Inclusive maximum selectable time bound (e.g. `'18:00:00'`). | `string` | `-` |
| `disabledHours` | Returns disabled hours (evaluated in 24-hour values). | `() => number[]` | `-` |
| `disabledMinutes` | Returns disabled minutes for the given hour. | `(hour?: number) => number[]` | `-` |
| `disabledSeconds` | Returns disabled seconds for the given hour and minute. | `(hour?: number, minute?: number) => number[]` | `-` |
| `hideDisabledOptions` | Hides disabled time options from wheel columns. | `boolean` | `false` |
| `disableConfirm` | Commits valid selections immediately when enabled; set `false` for explicit confirmation. | `boolean` | `false` |
| `editMode` | Editing mode: `direct` for inline field + popup, or `click` / `dblclick` for delayed editor popup. | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled open state of the popup or editor. | `boolean` | `-` |
| `defaultOpen` | Initial open state of the popup or editor in uncontrolled mode. | `boolean` | `false` |
| `openTriggerTarget` | Chooses whether clicking the field body or only the trigger icon opens the panel. | `'field' \| 'icon'` | `'field'` |
| `inputEditable` | Controls whether direct input accepts manual typing. | `boolean` | `true` |
| `popupContainer` | Top-level mount target (takes precedence over `popupProps`), including `false` for inline mounting. | `string \| HTMLElement \| false` | `-` |
| `popupProps` | Configures popup appearance in `direct` mode and can receive `onOpen` and `onClose` notifications; set `open` and `onOpenChange` on the field itself. | `TimePopupPresentationProps<Partial<TriggerProps>>` | `-` |
| `timePickerProps` | Customizes presentation of the hosted panel; supply the model, rules, and events on the `Time` field. | `TimePanelPresentationProps<TimePickerProps>` | `-` |
| `disabled` | Disables edits. In `direct` mode, a disabled native `fieldset` closes the time panel and discards uncommitted drafts; controls in the first `legend` follow the native exception. | `boolean` | `false` |
| `readOnly` | Makes the field read-only. | `boolean` | `false` |
| `readPretty` | Switches to formatted read-only presentation content. | `boolean` | `false` |
| `emptyText` | Fallback text displayed when empty in `readPretty` or delayed editor trigger view. | `string` | `'-'` |
| `size` | Control size applied to both the direct field and the delayed editor trigger. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Visual variant for the direct field. | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `hint` | Enables floating hint layout on the direct field. | `boolean` | `false` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | Shows loading feedback while keeping the editor trigger available. | `boolean` | `false` |
| `loadingMode` | Visual mode for loading feedback. | `'default' \| 'line'` | `'default'` |
| `clearable` | Enables the clear control. | `boolean` | `true` |
| `emptyValue` | Value or factory written on clear. In direct editing, a callback that synchronously replaces the value, disables the field, or removes it cancels that clear. | `TimeModelValue \| (() => TimeModelValue)` | `undefined` |
| `emptyValues` | Incoming values treated as empty. | `readonly unknown[]` | `[null, undefined, '']` |
| `beforeCommit` | Guards an explicit delayed editor save, receiving `{ value, previousValue }`, a `done` completion callback, and a context with an abort `signal`. | `(payload: { value: TimeModelValue; previousValue: TimeModelValue }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | `-` |

### Time Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom trigger element. |
| `prefix` | `ReactNode` | Leading content inside the direct field decorator. |
| `suffix` | `ReactNode` | Trailing content inside the direct field decorator. |
| `renderSelected` | `() => ReactNode` | Custom renderer for the selected value display. |
| `renderSuffixIcon` | `(scope: { focus: boolean; popupOpen: boolean }) => ReactNode` | Custom renderer for the suffix trigger icon. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom renderer for the clear icon. |
| `renderRead` | `(scope: { value: TimeModelValue; text: string }) => ReactNode` | Custom renderer for formatted `readPretty` content. |
| `renderExtra` | `() => ReactNode` | Custom extra footer content inside the time panel. |
| `renderActions` | `(scope: { value?: TimeValue; canConfirm: boolean; confirm(): boolean }) => ReactNode` | Custom footer actions inside the time panel; use `canConfirm` to disable unavailable confirmation. |

### Time Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: TimeModelValue) => void` | Called when a committed value updates the controlled model. |
| `onChange` | `(value: TimeModelValue, date: Date \| undefined) => void` | Called after `onValueChange` when the committed value changes, passing the parsed `Date`. |
| `onSelect` | `(value: string, date: Date) => void` | Called on draft wheel selections; cancelling the editor discards queued wheel selections. |
| `onOpenChange` | `(open: boolean) => void` | Reports open or close requests for the popup or editor. |
| `onClear` | `() => void` | Called when the field is cleared. In direct editing, synchronously replacing the value, disabling the field, or removing it cancels that clear. |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Called when clicking the field container. |
| `onFocus` | `(event: FocusEvent<HTMLDivElement>) => void` | Called when the field receives focus. |
| `onBlur` | `(event: FocusEvent<HTMLDivElement>) => void` | Called when the field loses focus. |

### Time Methods

A `TimeInstance` `ref` on `Time` exposes:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the field input in `direct` mode or requests opening the editor in delayed modes (for ranges, `0` targets start and `1` targets end). |
| `blur` | `() => void` | Blurs active controls inside the field and closes any open popup. |

### TimePicker Props

`TimePicker` is the standalone wheel selection panel.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `type` | Panel mode (`'time'` or `'time-range'`). | `'time' \| 'time-range'` | `'time'` |
| `value` | Controlled time value; passing `value` activates controlled mode. | `TimeValue` | `-` |
| `defaultValue` | Initial uncontrolled time value. | `TimeValue` | `-` |
| `format` | Time format string (defaults to `'hh:mm:ss a'` when `use12Hours` is enabled). | `string` | `'HH:mm:ss'` |
| `defaultFormat` | Fallback format used when `format` is omitted. | `string` | `-` |
| `use12Hours` | Enables 12-hour clock presentation. | `boolean` | `false` |
| `step` | Hour, minute, and second increments. | `TimeStep` | `-` |
| `min` | Inclusive minimum time bound. | `string` | `-` |
| `max` | Inclusive maximum time bound. | `string` | `-` |
| `disabledHours` | Filter returning disabled hours. | `() => number[]` | `-` |
| `disabledMinutes` | Filter returning disabled minutes. | `(hour?: number) => number[]` | `-` |
| `disabledSeconds` | Filter returning disabled seconds. | `(hour?: number, minute?: number) => number[]` | `-` |
| `hideDisabledOptions` | Hides disabled choices from columns. | `boolean` | `false` |
| `disableConfirm` | Commits valid selections immediately when enabled; set `false` for explicit confirmation. | `boolean` | `false` |
| `disabled` | Disables panel interaction. | `boolean` | `false` |
| `readOnly` | Makes the panel read-only. | `boolean` | `false` |
| `showNextDay` | Displays a next-day indicator for overnight ranges when `type="time-range"`. | `boolean` | `false` |

### TimePicker Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | Custom extra content rendered in the panel footer. |
| `renderActions` | `(scope: { value?: TimeValue; canConfirm: boolean; confirm(): boolean }) => ReactNode` | Custom action controls; use `canConfirm` to disable unavailable confirmation. |

### TimePicker Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onSelect` | `(value: string, date: Date) => void` | Reports draft wheel selections. Each wheel edit uses the latest draft, including when multiple edits occur before a render. |
| `onValueChange` | `(value: string) => void` | Reports committed model updates when the value changes. |
| `onChange` | `(value: string, date: Date) => void` | Reports changed committed values and parsed `Date` after `onValueChange`. |
| `onConfirm` | `(value: string, date: Date) => void` | Reports successful confirmation. |

### TimePicker Methods

`ref` (`TimePickerInstance`, i.e., `HTMLDivElement`) forwards the standalone panel root `<div>` element.

## Types

```ts
import {
  Time,
  TimePicker,
  type TimeActionsSlotProps,
  type TimeDisabledRules,
  type TimeEmits,
  type TimeExpose,
  type TimeInstance,
  type TimeModelValue,
  type TimePanelPresentationProps,
  type TimePickerEmits,
  type TimePickerInstance,
  type TimePickerProps,
  type TimePickerSlots,
  type TimePopupPresentationProps,
  type TimeProps,
  type TimeReadSlotProps,
  type TimeSlots,
  type TimeStep,
  type TimeSuffixIconSlotProps,
  type TimeValue,
  type TimeWheelPresentationProps,
} from '@cedar-design/ui-react'
```

```ts
export type TimeModelValue = TimeValue|null|undefined
export type TimePickerProps = SingleProps | (TimeRangePickerProps & {type:"time-range"})
export type TimePickerInstance = HTMLDivElement
export type TimeReadSlotProps = Parameters<NonNullable<TimeProps["renderRead"]>>[0]
export type TimeActionsSlotProps = Parameters<NonNullable<TimeProps["renderActions"]>>[0]
export type TimeSuffixIconSlotProps = Parameters<NonNullable<TimeProps["renderSuffixIcon"]>>[0]
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                               | Default / condition         | Affected styles                                              |
| ------------------------------------------------------ | --------------------------- | ------------------------------------------------------------ |
| `--c-time-picker-border-color`                         | `var(--c-color-neutral-3)`  | `border`, `border-bottom`, `border-inline-end`, `border-top` |
| `--c-time-picker-border-radius`                        | `var(--c-border-radius-md)` | `border-radius`                                              |
| `--c-time-picker-box-shadow`                           | `var(--c-shadow1-down)`     | `box-shadow`                                                 |
| `--c-time-picker-cell-background-color-active`         | `var(--c-sys-color-fill-subtle)`     | `background-color`                                           |
| `--c-time-picker-cell-background-color-hover`          | `var(--c-sys-color-fill-subtle)`     | `background-color`                                           |
| `--c-time-picker-cell-font-size`                       | `var(--c-font-size-body-3)` | `font-size`                                                  |
| `--c-time-picker-cell-font-weight`                     | `var(--c-font-weight-500)`  | `font-weight`                                                |
| `--c-time-picker-cell-font-weight-active`              | `var(--c-font-weight-500)`  | `font-weight`                                                |
| `--c-time-picker-cell-height`                          | `var(--c-size-6)`           | `height`, `line-height`, `padding-block`                     |
| `--c-time-picker-cell-padding-left`                    | `var(--c-spacing-9)`        | `padding-inline-start`                                       |
| `--c-time-picker-cell-spacing`                         | `var(--c-spacing-2)`        | `height`, `padding`, `padding-block`                         |
| `--c-time-picker-cell-text-color`                      | `var(--c-sys-color-content-primary)`     | `color`                                                      |
| `--c-time-picker-cell-text-color-disabled`             | `var(--c-sys-color-content-decorative)`     | `color`                                                      |
| `--c-time-picker-column-height`                        | `224px`                     | `block-size`, `height`, `padding-block`                      |
| `--c-time-picker-column-width`                         | `var(--c-size-16)`          | `width`                                                      |
| `--c-time-picker-footer-extra-font-size`               | `var(--c-font-size-body-1)` | `font-size`                                                  |
| `--c-time-picker-footer-padding`                       | `var(--c-spacing-4)`        | `padding`                                                    |
| `--c-time-picker-popover-body-reserve`                 | `128px`                     | `block-size`, `height`, `padding-block`                      |
| `--c-time-picker-popover-column-max-height`            | `224px`                     | `block-size`, `height`, `padding-block`                      |
| `--c-time-picker-popover-gap`                          | `32px`                      | `max-width`, `min-inline-size`                               |
| `--c-time-picker-range-gap`                            | `var(--c-spacing-6)`        | `gap`                                                        |
| `--c-time-picker-range-next-day-font-size`             | `var(--c-font-size-body-1)` | `font-size`                                                  |
| `--c-time-picker-range-panel-title-gap`                | `var(--c-spacing-3)`        | Component styling                                            |
| `--c-time-picker-range-panel-title-line-height`        | `22px`                      | `line-height`                                                |
| `--c-time-picker-range-panel-title-padding-horizontal` | `var(--c-spacing-6)`        | `padding`                                                    |
| `--c-time-picker-range-panel-title-padding-vertical`   | `var(--c-spacing-3)`        | `padding`                                                    |
| `--c-time-picker-range-wrapper-padding`                | `var(--c-spacing-4)`        | `padding`                                                    |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-time-picker-border-color: var(--c-color-neutral-3);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
