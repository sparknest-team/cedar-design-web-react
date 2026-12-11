## Date API

Import `Date`, `DatePicker`, and their prop and instance types from `@cedar-design/ui-react/date`. Import `@cedar-design/ui-react/date/style` for component styles.

On the field, supplying the `value` prop opts into controlled mode even when its value is `undefined`; omit `value` and set `defaultValue` for an uncontrolled field. Choosing a new calendar date preserves the selected clock time, including milliseconds; for `Date` and timestamp models, reselecting the same date also preserves the existing occurrence of a repeated local time.

### Date Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `DateSelection` | - | Controlled field value (supplying `value` enables controlled mode even when `undefined`). |
| `defaultValue` | `DateSelection` | - | Initial uncontrolled field value. |
| `type` | `'date' \| 'year' \| 'quarter' \| 'month' \| 'week'` | `'date'` | Calendar selection granularity. |
| `showTime` | `boolean` | `false` | Enables selecting a time of day alongside the date. |
| `multiple` | `boolean` | `false` | Enables multi-date selection. |
| `format` | `string \| ((date: Date) => string)` | - | Display and typed-input parsing format. |
| `valueFormat` | `string` | - | Output serialization format for model strings. |
| `timeZone` | `string` | - | IANA time zone identifier. `Date` objects and timestamps identify instants, while strings represent local time in the chosen zone; nonexistent skipped times are rejected and ambiguous repeated times use the earlier occurrence. |
| `min` | `DateValue` (`Date \| string \| number`) | - | Minimum selectable date or instant. |
| `max` | `DateValue` (`Date \| string \| number`) | - | Maximum selectable date or instant. |
| `disabledDate` | `(date: Date, side: DateSide) => boolean` | - | Disables specific calendar dates, receiving the candidate date and current endpoint. |
| `disabledTime` | `(date: Date, side: DateSide) => DateDisabledTime` | - | Disables specific hours, minutes, or seconds, receiving the candidate date and current endpoint. |
| `timePickerProps` | `DateTimePickerOptions` | `{}` | Time column options (`format`, `defaultValue`, `step`, `use12Hours`, `hideDisabledOptions`). |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Editing presentation mode: direct anchored calendar or click/double-click deferred editor. |
| `open` | `boolean` | - | Controlled open state of the calendar popup or deferred editor. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled open state. |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | Chooses whether clicking the whole field or only the trailing icon opens the editor. |
| `inputEditable` | `boolean` | `true` | Controls whether direct input accepts manual typing. |
| `popupContainer` | `PopupContainer` | - | Mount container set on the field; takes precedence over `popupProps.popupContainer`, including `false` for inline mounting. |
| `popupProps` | `DatePopupOptions` | `{}` | Direct-mode popup appearance and positioning options (check with `DatePopupOptions`; set open state and callbacks on the field itself). In a short viewport, the direct editor scrolls the panel body while keeping action buttons visible. |
| `datePickerProps` | `DatePickerOptions` | `{}` | Presentation options forwarded to the hosted calendar panel; supply model, rules, and events directly on `Date`. |
| `disabled` | `boolean` | - | Disables editing. A disabled native `fieldset` closes the deferred editor and discards its draft (in icon-triggered mode, the edit button hides while the date summary remains readable); in direct mode, a disabled `fieldset` closes the calendar and discards calendar and text drafts. Controls inside the first `legend` follow the native HTML exception. |
| `readOnly` | `boolean` | - | Allows reading while preventing edits. |
| `readPretty` | `boolean` | - | Switches to formatted read-only text presentation. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | Size applied to both the direct field and the delayed editor trigger. |
| `variant` | `'filled' \| 'outline' \| 'standard'` | - | Direct field visual variant. |
| `hint` | `boolean` | - | Enables floating hint presentation on the direct field. |
| `line` | `boolean` | `true` | Shows or hides the focus underline on the direct field. |
| `error` | `boolean` | - | Displays error styling on the direct field. |
| `textColor` | `string` | - | Custom field text color. |
| `focusColor` | `string` | - | Custom focused accent color. |
| `blurColor` | `string` | - | Custom unfocused border or line color. |
| `loading` | `boolean` | `false` | Shows loading feedback while keeping the editor trigger available. |
| `loadingMode` | `'default' \| 'line'` | `'default'` | Loading indicator mode. |
| `placeholder` | `string` | - | Placeholder text when empty. |
| `separator` | `string` | `', '` | Separator text used when formatting multiple dates. |
| `clearable` | `boolean` | `true` | Enables the clear control. |
| `emptyValue` | `DateSelection \| (() => DateSelection)` | - | Value written when clearing. A direct clear is cancelled if the `emptyValue` factory synchronously replaces the controlled value, locks an endpoint, or unmounts the field. |
| `emptyValues` | `readonly unknown[]` | - | Incoming values treated as empty. |
| `emptyText` | `string` | `'-'` | Fallback text displayed for empty values in `readPretty` mode. |
| `beforeCommit` | `CommitGuard<DateSelection>` | - | Guards an explicit editor save, receiving `{ value, previousValue }`, a `done` callback, and a context with an `AbortSignal`. |
| `disableConfirm` | `boolean` | `false` | Commits valid selections immediately without an explicit Confirm button when `true`. |
| `pickerValue` | `DateSelection` | - | Controlled visible calendar viewport date. |
| `defaultPickerValue` | `DateSelection` | - | Initial uncontrolled visible calendar viewport date. |
| `shortcuts` | `readonly DateShortcut[]` | `[]` | Preset shortcut entries shown in the panel. |
| `shortcutsPosition` | `'left' \| 'bottom' \| 'right'` | `'bottom'` | Placement of the shortcuts bar. |
| `previewShortcut` | `boolean` | `true` | Previews a shortcut's date on hover or focus. |
| `dayStartOfWeek` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` | First weekday (`0` for Sunday, `1` for Monday). |
| `showCurrent` | `boolean` | `true` | Marks today's cell in the calendar grid. |
| `showNowButton` | `boolean` | `true` | Shows the Now / Today action button in the panel footer. |
| `abbreviation` | `boolean` | `true` | Uses abbreviated weekday headings. |

### Date Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderTrigger` | `(scope: DateTriggerScope) => ReactNode` | Replaces the field trigger; receives `{ value, text, open, buttonProps }` so `buttonProps` can be forwarded onto the custom button. |
| `renderSelected` | `() => ReactNode` | Customizes the selected-value display inside the direct field. |
| `renderSuffixIcon` | `(scope: DateSuffixIconScope) => ReactNode` | Customizes the trailing trigger icon, receiving `{ focus, popupOpen }`. |
| `renderClearIcon` | `(scope: ClearIconScope) => ReactNode` | Customizes the clear icon button. |
| `renderRead` | `(scope: { value: DateSelection; text: string }) => ReactNode` | Customizes formatted `readPretty` content. |
| `prefix` | `ReactNode` | Prefix content rendered inside the direct field. |
| `suffix` | `ReactNode` | Extra suffix content rendered inside the direct field. |
| `dateRender` | `(scope: { date: Date; type?: 'start' \| 'end' }) => ReactNode` | Customizes individual calendar date cells. |
| `renderExtra` | `() => ReactNode` | Custom extra content rendered below the calendar grid. |
| `actions` | `(scope: DateActionScope) => ReactNode` | Customizes the panel action bar, receiving `{ confirm, disabled, selectNow, nowDisabled }`. |

### Date Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | Updates the controlled value when a selection commits. |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Fires on draft selection. Cancelling the editor discards queued date selection, shortcut, and calendar navigation events; when committing typed input, synchronously replacing the controlled value or unmounting the field inside `onSelect` cancels that input's pending update. |
| `onChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Fires when the committed value changes. |
| `onOpenChange` | `(open: boolean) => void` | Reports an open or close request for the calendar or deferred editor. |
| `onClear` | `() => void` | Fires when the clear operation completes. |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | Fires first during calendar page navigation with the proposed viewport value. |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Fires after `onPickerValueUpdate` with viewport `Date` objects and formatted display text. |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | Fires after a shortcut is selected. |
| `onFocus` | `(event: FocusEvent<HTMLElement>) => void` | Fires when the field receives focus. |
| `onBlur` | `(event: FocusEvent<HTMLElement>) => void` | Fires when the field loses focus. |
| `onClick` | `(event: MouseEvent<HTMLElement>) => void` | Fires when the field is clicked. |

### Date Instance Methods

Access focus controls via `ref` (`DateInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the field (for ranges, pass `0` for start and `1` for end). |
| `blur` | `() => void` | Blurs the field. |

### DatePicker Props

Use `DatePicker` or `Date.Picker` for a standalone calendar panel. The calendar grid supports arrow-key focus movement that skips disabled dates, while `Home` and `End` move within the current row; moving focus leaves the selection unchanged.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `DateSelection` | - | Controlled selected value. |
| `defaultValue` | `DateSelection` | - | Initial uncontrolled value. |
| `disableConfirm` | `boolean` | `true` | Commits valid selections immediately when `true`; set to `false` for an explicit confirmation step. If the selection callback synchronously replaces the controlled value or switches to explicit confirmation, the original proposal does not commit immediately. |
| `type` | `'date' \| 'year' \| 'quarter' \| 'month' \| 'week'` | `'date'` | Calendar selection granularity. |
| `showTime` | `boolean` | `false` | Enables time-of-day wheel columns; consecutive wheel edits use the latest draft and recheck disabled times. |
| `multiple` | `boolean` | `false` | Enables multiple date selection. |
| `format` | `string \| ((date: Date) => string)` | - | Display format string or formatter callback. |
| `valueFormat` | `string` | - | Serialization format for string models. |
| `timeZone` | `string` | - | IANA time zone; `Date` objects and timestamps identify instants, strings represent local time in the zone, nonexistent times are rejected, and ambiguous strings use the earlier occurrence. |
| `min` | `DateValue` | - | Minimum selectable date or time. |
| `max` | `DateValue` | - | Maximum selectable date or time. |
| `disabledDate` | `(date: Date, side: DateSide) => boolean` | - | Disables specific dates, receiving the candidate date and current endpoint. |
| `disabledTime` | `(date: Date, side: DateSide) => DateDisabledTime` | - | Disables specific time units, receiving the candidate date and current endpoint. |
| `timePickerProps` | `DateTimePickerOptions` | - | Configures time columns: `timePickerProps.format` chooses time columns and clock format (for example, `'hh:mm A'` shows a 12-hour clock with AM/PM, omits seconds, and preserves existing model seconds when editing minutes); `timePickerProps.defaultValue` supplies the initial clock time for an empty `showTime` panel (strings use `timePickerProps.format`, opening leaves the model unchanged, and the first date selection adopts this clock time). |
| `pickerValue` | `DateSelection` | - | Controlled visible calendar viewport page. |
| `defaultPickerValue` | `DateSelection` | - | Initial uncontrolled visible calendar page; in uncontrolled mode each arrow click advances from the latest viewport. |
| `shortcuts` | `readonly DateShortcut[]` | `[]` | Shortcut definitions shown in the panel. |
| `shortcutsPosition` | `'left' \| 'bottom' \| 'right'` | `'bottom'` | Placement of the shortcuts bar. |
| `previewShortcut` | `boolean` | `true` | Previews shortcut dates on hover or focus. |
| `dayStartOfWeek` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` | First weekday (`0` for Sunday). |
| `showCurrent` | `boolean` | `true` | Highlights today in the grid. |
| `showNowButton` | `boolean` | `true` | Shows the Now / Today footer button. |
| `abbreviation` | `boolean` | `true` | Uses abbreviated weekday labels. |
| `disabled` | `boolean \| readonly boolean[]` | `false` | Disables panel interaction. |
| `readonly` | `boolean` | `false` | Marks the panel read-only. |
| `emptyValue` | `DateSelection \| (() => DateSelection)` | - | Fallback empty value. |

### DatePicker Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `dateRender` | `(scope: { date: Date; type?: 'start' \| 'end' }) => ReactNode` | Custom renderer for individual date cells. |
| `renderExtra` | `() => ReactNode` | Custom extra content rendered in the panel body. |
| `actions` | `(scope: DateActionScope) => ReactNode` | Custom renderer for the panel action bar. |

### DatePicker Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | Emits committed model updates. |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Fires on draft selection; unmounting the picker synchronously inside `onSelect` cancels the pending selection. |
| `onChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Fires when the committed value changes. |
| `onConfirm` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Fires upon successful confirmation. |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | Reports the proposed viewport value during calendar navigation before `onPickerValueChange`. |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Reports viewport `Date` objects and formatted display text during calendar navigation. |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | Fires when a shortcut is successfully selected. |

### DatePicker Ref

`ref` (`DatePickerInstance`, `HTMLDivElement`) points to the standalone calendar panel root `div` element.

### Default Configuration Methods

| Method | Signature | Description |
| --- | --- | --- |
| `Date.setPropsDefaults` | `(defaults: Partial<DateProps>) => void` | Sets defaults for the `Date` field and its embedded calendar (including `defaultPickerValue` and `showNowButton`); props passed directly to an instance take precedence. |
| `DatePicker.setPropsDefaults` | `(defaults: Partial<DatePickerProps>) => void` | Sets defaults for standalone `DatePicker` instances. |
