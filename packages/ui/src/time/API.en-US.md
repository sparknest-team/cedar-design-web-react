## Time API

Import `Time`, `TimePicker`, `TimeProps`, `TimePickerProps`, `TimeInstance`, `TimePickerInstance`, `TimeModelValue`, `TimeValue`, `TimeStep`, and `TimeDisabledRules` from `@cedar-design/ui-react/time`. Import `@cedar-design/ui-react/time/style` for the component styles.

Supplying the `value` prop on the field opts into controlled mode, even when its value is `undefined`. Omit `value` and set `defaultValue` for an uncontrolled field. In a short viewport, the time panel scrolls internally while keeping its action buttons visible.

### Time Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `TimeModelValue` | `-` | Controlled time value (`string \| number \| Date \| null \| undefined`); passing `value` activates controlled mode even when `undefined`. |
| `defaultValue` | `TimeValue` | `-` | Initial time value in uncontrolled mode (`string \| number \| Date`). |
| `placeholder` | `string` | `-` | Input placeholder text. |
| `format` | `string` | `'HH:mm:ss'` | Time display and output format (defaults to `'hh:mm:ss a'` when `use12Hours` is enabled). |
| `defaultFormat` | `string` | `-` | Fallback format used when `format` is omitted. |
| `use12Hours` | `boolean` | `false` | Enables 12-hour clock presentation. |
| `step` | `TimeStep` | `-` | Hour, minute, and second increments (`{ hour?: number; minute?: number; second?: number }`). |
| `min` | `string` | `-` | Inclusive minimum selectable time bound (e.g. `'09:00:00'`). |
| `max` | `string` | `-` | Inclusive maximum selectable time bound (e.g. `'18:00:00'`). |
| `disabledHours` | `() => number[]` | `-` | Returns disabled hours (evaluated in 24-hour values). |
| `disabledMinutes` | `(hour?: number) => number[]` | `-` | Returns disabled minutes for the given hour. |
| `disabledSeconds` | `(hour?: number, minute?: number) => number[]` | `-` | Returns disabled seconds for the given hour and minute. |
| `hideDisabledOptions` | `boolean` | `false` | Hides disabled time options from wheel columns. |
| `disableConfirm` | `boolean` | `false` | Commits valid selections immediately when enabled; set `false` for explicit confirmation. |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Editing mode: `direct` for inline field + popup, or `click` / `dblclick` for delayed editor popup. |
| `open` | `boolean` | `-` | Controlled open state of the popup or editor. |
| `defaultOpen` | `boolean` | `false` | Initial open state of the popup or editor in uncontrolled mode. |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | Chooses whether clicking the field body or only the trigger icon opens the panel. |
| `inputEditable` | `boolean` | `true` | Controls whether direct input accepts manual typing. |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | Top-level mount target (takes precedence over `popupProps`), including `false` for inline mounting. |
| `popupProps` | `TimePopupPresentationProps<Partial<TriggerProps>>` | `-` | Configures popup appearance in `direct` mode and can receive `onOpen` and `onClose` notifications; set `open` and `onOpenChange` on the field itself. |
| `timePickerProps` | `TimePanelPresentationProps<TimePickerProps>` | `-` | Customizes presentation of the hosted panel; supply the model, rules, and events on the `Time` field. |
| `disabled` | `boolean` | `false` | Disables edits. In `direct` mode, a disabled native `fieldset` closes the time panel and discards uncommitted drafts; controls in the first `legend` follow the native exception. |
| `readOnly` | `boolean` | `false` | Makes the field read-only. |
| `readPretty` | `boolean` | `false` | Switches to formatted read-only presentation content. |
| `emptyText` | `string` | `'-'` | Fallback text displayed when empty in `readPretty` or delayed editor trigger view. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Control size applied to both the direct field and the delayed editor trigger. |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | Visual variant for the direct field. |
| `hint` | `boolean` | `false` | Enables floating hint layout on the direct field. |
| `line` | `boolean` | `true` | Displays the bottom line on the direct field. |
| `error` | `boolean` | `false` | Displays error state on the direct field (inherits form validation state when omitted). |
| `loading` | `boolean` | `false` | Shows loading feedback while keeping the editor trigger available. |
| `loadingMode` | `'default' \| 'line'` | `'default'` | Visual mode for loading feedback. |
| `textColor` | `string` | `-` | Custom text color. |
| `focusColor` | `string` | `-` | Custom accent color while focused. |
| `blurColor` | `string` | `-` | Custom border color while unfocused. |
| `clearable` | `boolean` | `true` | Enables the clear control. |
| `emptyValue` | `TimeModelValue \| (() => TimeModelValue)` | `undefined` | Value or factory written on clear. In direct editing, a callback that synchronously replaces the value, disables the field, or removes it cancels that clear. |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | Incoming values treated as empty. |
| `beforeCommit` | `(payload: { value: TimeModelValue; previousValue: TimeModelValue }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | `-` | Guards an explicit delayed editor save, receiving `{ value, previousValue }`, a `done` completion callback, and a context with an abort `signal`. |

### Time Render Props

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

### Time Event Callbacks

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

### Time Instance Methods

A `TimeInstance` `ref` on `Time` exposes:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the field input in `direct` mode or requests opening the editor in delayed modes (for ranges, `0` targets start and `1` targets end). |
| `blur` | `() => void` | Blurs active controls inside the field and closes any open popup. |

### TimePicker Props

`TimePicker` is the standalone wheel selection panel.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `'time' \| 'time-range'` | `'time'` | Panel mode (`'time'` or `'time-range'`). |
| `value` | `TimeValue` | `-` | Controlled time value; passing `value` activates controlled mode. |
| `defaultValue` | `TimeValue` | `-` | Initial uncontrolled time value. |
| `format` | `string` | `'HH:mm:ss'` | Time format string (defaults to `'hh:mm:ss a'` when `use12Hours` is enabled). |
| `defaultFormat` | `string` | `-` | Fallback format used when `format` is omitted. |
| `use12Hours` | `boolean` | `false` | Enables 12-hour clock presentation. |
| `step` | `TimeStep` | `-` | Hour, minute, and second increments. |
| `min` | `string` | `-` | Inclusive minimum time bound. |
| `max` | `string` | `-` | Inclusive maximum time bound. |
| `disabledHours` | `() => number[]` | `-` | Filter returning disabled hours. |
| `disabledMinutes` | `(hour?: number) => number[]` | `-` | Filter returning disabled minutes. |
| `disabledSeconds` | `(hour?: number, minute?: number) => number[]` | `-` | Filter returning disabled seconds. |
| `hideDisabledOptions` | `boolean` | `false` | Hides disabled choices from columns. |
| `disableConfirm` | `boolean` | `false` | Commits valid selections immediately when enabled; set `false` for explicit confirmation. |
| `disabled` | `boolean` | `false` | Disables panel interaction. |
| `readOnly` | `boolean` | `false` | Makes the panel read-only. |
| `showNextDay` | `boolean` | `false` | Displays a next-day indicator for overnight ranges when `type="time-range"`. |

### TimePicker Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | Custom extra content rendered in the panel footer. |
| `renderActions` | `(scope: { value?: TimeValue; canConfirm: boolean; confirm(): boolean }) => ReactNode` | Custom action controls; use `canConfirm` to disable unavailable confirmation. |

### TimePicker Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onSelect` | `(value: string, date: Date) => void` | Reports draft wheel selections. Each wheel edit uses the latest draft, including when multiple edits occur before a render. |
| `onValueChange` | `(value: string) => void` | Reports committed model updates when the value changes. |
| `onChange` | `(value: string, date: Date) => void` | Reports changed committed values and parsed `Date` after `onValueChange`. |
| `onConfirm` | `(value: string, date: Date) => void` | Reports successful confirmation. |

### TimePicker Ref

`ref` (`TimePickerInstance`, i.e., `HTMLDivElement`) forwards the standalone panel root `<div>` element.
