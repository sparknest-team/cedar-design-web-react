## API

Import `TimeRange`, `TimeRangePicker`, `TimeRangeProps`, `TimeRangePickerProps`, `TimeRangeInstance`, `TimeRangePickerInstance`, and `TimeRangeModelValue` from `@cedar-design/ui-react/time-range`. Import `@cedar-design/ui-react/time-range/style` for the component styles.

Supplying the `value` prop on the field opts into controlled mode, even when its value is `undefined`. Omit `value` and set `defaultValue` for an uncontrolled field. In a short viewport, the time panel scrolls internally while keeping its action buttons visible.

### TimeRange Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled time range value (`(TimeValue \| undefined)[] \| null \| undefined`); passing `value` activates controlled mode even when `undefined`. | `TimeRangeModelValue` | `-` |
| `defaultValue` | Initial start and end time array in uncontrolled mode. | `(TimeValue \| undefined)[]` | `-` |
| `placeholder` | Placeholder text for the start and end inputs (single string or two-item tuple). | `string \| readonly string[]` | `-` |
| `separator` | Separator text rendered between the start and end values. | `string` | `' ~ '` |
| `rangeGrouping` | Arranges range selection columns by logical time part (`part`) or by start/end endpoint (`endpoint`). | `'part' \| 'endpoint'` | `'part'` |
| `showNextDay` | Displays a next-day indicator when the end time is earlier than the start time. | `boolean` | `false` |
| `format` | Time display and output format (defaults to `'hh:mm:ss a'` when `use12Hours` is enabled). | `string` | `'HH:mm:ss'` |
| `defaultFormat` | Fallback format used when `format` is omitted. | `string` | `-` |
| `use12Hours` | Enables 12-hour clock presentation. | `boolean` | `false` |
| `step` | Hour, minute, and second increments (`{ hour?: number; minute?: number; second?: number }`). | `TimeStep` | `-` |
| `min` | Inclusive minimum selectable time bound. | `string` | `-` |
| `max` | Inclusive maximum selectable time bound. | `string` | `-` |
| `disabledHours` | Returns disabled hours (evaluated in 24-hour values). | `() => number[]` | `-` |
| `disabledMinutes` | Returns disabled minutes for the given hour. | `(hour?: number) => number[]` | `-` |
| `disabledSeconds` | Returns disabled seconds for the given hour and minute. | `(hour?: number, minute?: number) => number[]` | `-` |
| `hideDisabledOptions` | Hides disabled time options from wheel columns. | `boolean` | `false` |
| `disableConfirm` | Commits valid range selections immediately when enabled; set `false` for explicit confirmation. | `boolean` | `false` |
| `editMode` | Editing mode: `direct` for inline field + popup, or `click` / `dblclick` for delayed editor popup. | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled open state of the popup or editor. | `boolean` | `-` |
| `defaultOpen` | Initial open state of the popup or editor in uncontrolled mode. | `boolean` | `false` |
| `openTriggerTarget` | Chooses whether clicking the field body or only the trigger icon opens the panel. | `'field' \| 'icon'` | `'field'` |
| `inputEditable` | Controls whether direct inputs accept manual typing. | `boolean` | `true` |
| `popupContainer` | Top-level mount target (takes precedence over `popupProps`), including `false` for inline mounting. | `string \| HTMLElement \| false` | `-` |
| `popupProps` | Configures popup appearance in `direct` mode and can receive `onOpen` and `onClose` notifications; set `open` and `onOpenChange` on the field itself. | `TimePopupPresentationProps<Partial<TriggerProps>>` | `-` |
| `timeRangePickerProps` | Customizes presentation of the hosted range panel; supply the model, rules, and events on the `TimeRange` field. | `TimePanelPresentationProps<TimeRangePickerProps>` | `-` |
| `disabled` | Disables edits. In `direct` mode, a disabled native `fieldset` closes the time panel and discards uncommitted drafts; controls in the first `legend` follow the native exception. | `boolean` | `false` |
| `readOnly` | Makes the field read-only. In `direct` mode, read-only inputs can still receive focus, and focusing or clicking them preserves the panel's active endpoint. | `boolean` | `false` |
| `readPretty` | Switches to formatted read-only presentation content. | `boolean` | `false` |
| `emptyText` | Fallback text displayed when empty in `readPretty` or delayed editor trigger view. | `string` | `'-'` |
| `size` | Control size applied to both the direct field and the delayed editor trigger. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Visual variant for the direct field. | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `hint` | Enables floating hint layout on the direct field. | `boolean` | `false` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | Shows loading feedback while keeping the editor trigger available. | `boolean` | `false` |
| `loadingMode` | Visual mode for loading feedback. | `'default' \| 'line'` | `'default'` |
| `clearable` | Enables the clear control. | `boolean` | `true` |
| `emptyValue` | Value or factory written on clear. In direct editing, a callback that synchronously replaces the value, disables the field, or removes it cancels that clear. | `TimeRangeModelValue \| (() => TimeRangeModelValue)` | `undefined` |
| `emptyValues` | Incoming values treated as empty. | `readonly unknown[]` | `[null, undefined, '']` |
| `beforeCommit` | Guards an explicit delayed editor save, receiving `{ value, previousValue }`, a `done` completion callback, and a context with an abort `signal`. | `(payload: { value: TimeRangeModelValue; previousValue: TimeRangeModelValue }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | `-` |

### TimeRange Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom trigger element. |
| `prefix` | `ReactNode` | Leading content inside the direct field decorator. |
| `suffix` | `ReactNode` | Trailing content inside the direct field decorator. |
| `renderSeparator` | `() => ReactNode` | Custom renderer for the separator between start and end values (overrides `separator`). |
| `renderSelected` | `() => ReactNode` | Custom renderer for the selected range display. |
| `renderSuffixIcon` | `(scope: { focus: boolean; popupOpen: boolean }) => ReactNode` | Custom renderer for the suffix trigger icon. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom renderer for the clear icon. |
| `renderRead` | `(scope: { value: TimeRangeModelValue; text: string }) => ReactNode` | Custom renderer for formatted `readPretty` content. |
| `renderExtra` | `() => ReactNode` | Custom extra footer content inside the range panel. |
| `renderActions` | `(scope: { value?: (TimeValue \| undefined)[]; canConfirm: boolean; confirm(): boolean }) => ReactNode` | Custom footer actions inside the range panel; use `canConfirm` to disable unavailable confirmation. |

### TimeRange Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: TimeRangeModelValue) => void` | Called with a cloned array when a committed range updates the controlled model. |
| `onChange` | `(value: TimeRangeModelValue, dates: (Date \| undefined)[] \| undefined) => void` | Called after `onValueChange` when the committed range changes, passing parsed `Date` endpoints. |
| `onSelect` | `(value: (string \| undefined)[], dates: (Date \| undefined)[]) => void` | Called on draft wheel selections; cancelling the editor discards queued wheel selections. |
| `onOpenChange` | `(open: boolean) => void` | Reports open or close requests for the popup or editor. |
| `onClear` | `() => void` | Called when the field is cleared. In direct editing, synchronously replacing the value, disabling the field, or removing it cancels that clear. |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Called when clicking the field container. |
| `onFocus` | `(event: FocusEvent<HTMLDivElement>) => void` | Called when the field receives focus. |
| `onBlur` | `(event: FocusEvent<HTMLDivElement>) => void` | Called when the field loses focus. |

### TimeRange Methods

A `TimeRangeInstance` `ref` on `TimeRange` exposes:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the range endpoint (`0` for start, `1` for end). In delayed editing modes, `focus(index)` opens the editor and focuses an hour option for that endpoint. |
| `blur` | `() => void` | Blurs active controls inside the field and closes any open popup. |

### TimeRangePicker Props

`TimeRangePicker` is the standalone time range wheel selection panel.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled start and end time array; passing `value` activates controlled mode. | `(TimeValue \| undefined)[]` | `-` |
| `defaultValue` | Initial uncontrolled start and end time array. | `(TimeValue \| undefined)[]` | `-` |
| `rangeGrouping` | Arranges range selection by logical time part (`part`) or by start/end endpoint (`endpoint`). | `'part' \| 'endpoint'` | `'part'` |
| `showNextDay` | Displays a next-day indicator for an overnight time range. | `boolean` | `false` |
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
| `disableConfirm` | Commits valid range selections immediately when enabled; set `false` for explicit confirmation. | `boolean` | `false` |
| `disabled` | Disables panel interaction. | `boolean` | `false` |
| `readOnly` | Makes the panel read-only. | `boolean` | `false` |

### TimeRangePicker Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | Custom extra content rendered in the panel footer. |
| `renderActions` | `(scope: { value?: (TimeValue \| undefined)[]; canConfirm: boolean; confirm(): boolean }) => ReactNode` | Custom action controls; use `canConfirm` to disable unavailable confirmation. |

### TimeRangePicker Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onSelect` | `(value: (string \| undefined)[], dates: (Date \| undefined)[]) => void` | Reports draft wheel selections. Each wheel edit uses the latest draft, including when multiple edits occur before a render. |
| `onValueChange` | `(value: string[]) => void` | Reports committed range model updates when the value changes. |
| `onChange` | `(value: string[], dates: Date[]) => void` | Reports changed committed range values and parsed `Date` objects after `onValueChange`. |
| `onConfirm` | `(value: string[], dates: Date[]) => void` | Reports successful confirmation. |

### TimeRangePicker Methods

`ref` (`TimeRangePickerInstance`, i.e., `HTMLDivElement`) forwards the standalone panel root `<div>` element.

## Types

```ts
import {
  TimeRange,
  TimeRangePicker,
  type TimeRangeActionsSlotProps,
  type TimeRangeEmits,
  type TimeRangeExpose,
  type TimeRangeInstance,
  type TimeRangeModelValue,
  type TimeRangePickerEmits,
  type TimeRangePickerInstance,
  type TimeRangePickerProps,
  type TimeRangePickerSlots,
  type TimeRangeProps,
  type TimeRangeReadSlotProps,
  type TimeRangeSlots,
} from '@cedar-design/ui-react'
```

```ts
export type TimeRangePickerInstance = HTMLDivElement
export type TimeRangeReadSlotProps = Parameters<NonNullable<TimeRangeProps["renderRead"]>>[0]
export type TimeRangeActionsSlotProps = Parameters<NonNullable<TimeRangeProps["renderActions"]>>[0]
```

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page. The appearance of composed controls follows the public variables of `time`; a shared variable can affect other controls in the same DOM subtree.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
