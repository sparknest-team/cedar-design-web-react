## DateRange API

Import `DateRange`, `DateRangePicker`, and their prop and instance types from `@cedar-design/ui-react/date-range`. Import `@cedar-design/ui-react/date-range/style` for component styles.

With `showTime`, the footer button shows both times in `part` mode or the active endpoint’s time in `endpoint` mode; when no time is available it shows “Select time”. In the time view, the footer button shows the corresponding dates and clicking it returns to the calendar with the selection preserved. The footer uses `HH:mm:ss` by default independently of the field’s `format`; set `timePickerProps.format` to configure the footer clock format, endpoint clock labels, and time columns (for example, `'hh:mm A'` shows a 12-hour clock, hides seconds, and preserves existing model seconds when editing minutes). `timePickerProps.defaultValue` supplies an initial clock time for empty endpoints as either a single shared value or a `[start, end]` array, while existing selections take precedence.

On the field, supplying the `value` prop opts into controlled mode even when its value is `undefined`; omit `value` and set `defaultValue` for an uncontrolled field. For `Date` and timestamp endpoints, choosing a time within the same repeated hour preserves the endpoint's offset in both the system time zone and an explicit `timeZone`. Choosing a new calendar date preserves the selected clock including milliseconds, and reselecting the same date preserves the existing occurrence of a repeated local time.

### DateRange Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `DateSelection` | - | Controlled date-range value (supplying `value` enables controlled mode even when `undefined`). |
| `defaultValue` | `DateSelection` | - | Initial uncontrolled date-range value. |
| `type` | `'date' \| 'year' \| 'quarter' \| 'month' \| 'week'` | `'date'` | Calendar selection granularity. |
| `showTime` | `boolean` | `false` | Enables selecting times of day for the range endpoints. |
| `rangeGrouping` | `'part' \| 'endpoint'` | `'part'` | Arranges range editing by logical date/time part (`'part'`) or by start/end endpoint (`'endpoint'`). |
| `exchangeTime` | `boolean` | - | Controls whether endpoint clock times swap along with dates when reversed endpoints are normalized. |
| `format` | `string \| ((date: Date) => string)` | - | Display and typed-input parsing format. |
| `valueFormat` | `string` | - | Serialization format for string models. |
| `timeZone` | `string` | - | IANA time zone identifier. Editing one endpoint preserves the other unchanged `Date` or timestamp, including its milliseconds and its occurrence in a repeated hour. |
| `min` | `DateValue` | - | Minimum selectable date or instant. |
| `max` | `DateValue` | - | Maximum selectable date or instant. |
| `disabledDate` | `(date: Date, side: DateSide) => boolean` | - | Disables specific dates, receiving the candidate date and current endpoint (`'start'` or `'end'`). |
| `disabledTime` | `(date: Date, side: DateSide) => DateDisabledTime` | - | Disables specific time units, receiving the candidate date and current endpoint. |
| `timePickerProps` | `DateTimePickerOptions` | `{}` | Time picker options (`format`, `defaultValue`, `step`, `use12Hours`, `hideDisabledOptions`). |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Editing presentation mode: direct anchored popup or click/double-click deferred editor. |
| `open` | `boolean` | - | Controlled open state of the popup or deferred editor. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled open state. |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | Chooses whether clicking the field or only the trailing icon opens the editor. |
| `inputEditable` | `boolean` | `true` | Controls whether direct endpoint inputs accept manual typing. |
| `popupContainer` | `PopupContainer` | - | Mount container set on the field; top-level setting takes precedence, including `false` for inline mounting. |
| `popupProps` | `DateRangePopupOptions` | `{}` | Direct-mode popup appearance and positioning options (set open state and callbacks on the field). In a short viewport, the direct editor scrolls the panel body and keeps actions visible. |
| `dateRangePickerProps` | `DateRangePickerOptions` | `{}` | Presentation options forwarded to the hosted range panel; set model, rules, events, `rangeGrouping`, and `showNowButton` directly on `DateRange`. |
| `disabled` | `boolean \| readonly boolean[]` | - | Disables editing globally or per `[start, end]` endpoint. In direct mode, a disabled native `fieldset` closes the calendar and discards calendar and text drafts; controls in the first `legend` follow the native exception. |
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
| `loading` | `boolean` | `false` | Displays loading feedback while keeping the editor trigger available. |
| `loadingMode` | `'default' \| 'line'` | `'default'` | Loading indicator style. |
| `placeholder` | `string \| readonly string[]` | - | Shared placeholder string or `[startPlaceholder, endPlaceholder]` tuple. |
| `separator` | `string` | `' ~ '` | Plain-text separator between start and end inputs. |
| `clearable` | `boolean` | `true` | Enables the clear control. |
| `emptyValue` | `DateSelection \| (() => DateSelection)` | - | Value written when clearing. A direct clear is cancelled if the `emptyValue` factory synchronously replaces the controlled value, locks an endpoint, or unmounts the field. |
| `emptyValues` | `readonly unknown[]` | - | Incoming values treated as empty. |
| `emptyText` | `string` | `'-'` | Fallback text displayed for empty values in `readPretty` mode. |
| `beforeCommit` | `CommitGuard<DateSelection>` | - | Guards an explicit editor save, receiving `{ value, previousValue }`, a `done` callback, and a context with an `AbortSignal`. |
| `disableConfirm` | `boolean` | `false` | Commits a valid range immediately without requiring explicit confirmation when `true`. |
| `pickerValue` | `DateSelection` | - | Controlled visible calendar viewport value. |
| `defaultPickerValue` | `DateSelection` | - | Initial uncontrolled visible calendar viewport value. |
| `shortcuts` | `readonly DateShortcut[]` | `[]` | Preset range shortcuts shown in the panel. |
| `shortcutsPosition` | `'left' \| 'bottom' \| 'right'` | `'bottom'` | Placement of the shortcuts bar. |
| `previewShortcut` | `boolean` | `true` | Previews shortcut ranges on hover or focus. |
| `dayStartOfWeek` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` | First weekday (`0` for Sunday). |
| `showCurrent` | `boolean` | `true` | Marks today's date in the grid. |
| `abbreviation` | `boolean` | `true` | Uses abbreviated weekday labels. |

### DateRange Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderSeparator` | `() => ReactNode` | Custom separator node between start and end values, overriding `separator`. |
| `renderTrigger` | `(scope: DateTriggerScope) => ReactNode` | Replaces the field trigger; receives `{ value, text, open, buttonProps }` to forward `buttonProps` onto the custom button. |
| `renderSelected` | `() => ReactNode` | Customizes the selected-value display inside the direct field. |
| `renderSuffixIcon` | `(scope: DateSuffixIconScope) => ReactNode` | Customizes the trailing trigger icon, receiving `{ focus, popupOpen }`. |
| `renderClearIcon` | `(scope: ClearIconScope) => ReactNode` | Customizes the clear icon button. |
| `renderRead` | `(scope: { value: DateSelection; text: string }) => ReactNode` | Customizes formatted `readPretty` content. |
| `prefix` | `ReactNode` | Prefix content inside the direct field. |
| `suffix` | `ReactNode` | Suffix content inside the direct field. |
| `dateRender` | `(scope: { date: Date; type?: 'start' \| 'end' }) => ReactNode` | Customizes individual calendar date cells. |
| `renderExtra` | `() => ReactNode` | Custom extra content rendered in the panel body. |
| `actions` | `(scope: DateActionScope) => ReactNode` | Customizes the panel action bar. |

### DateRange Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | Updates the controlled value when a range commits. |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Fires on draft selection. Cancelling the editor discards queued date selection, shortcut, and calendar navigation events; when committing typed input, synchronously replacing the controlled value or unmounting the field inside `onSelect` cancels that input's pending update. Closing the editor or disabling its native `fieldset` also stops pending endpoint and date/time view switches. |
| `onChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Fires when the committed range value changes. |
| `onOpenChange` | `(open: boolean) => void` | Reports open or close requests for the popup or deferred editor. |
| `onClear` | `() => void` | Fires when the clear operation completes. |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | Reports the proposed viewport value during calendar navigation before `onPickerValueChange`. |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Reports viewport `Date` objects and formatted display text during calendar navigation. |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | Fires when a shortcut range is selected. |
| `onFocus` | `(event: FocusEvent<HTMLElement>) => void` | Fires when the field receives focus. |
| `onBlur` | `(event: FocusEvent<HTMLElement>) => void` | Fires when the field loses focus. |
| `onClick` | `(event: MouseEvent<HTMLElement>) => void` | Fires when the field is clicked. |

### DateRange Instance Methods

Access focus controls via `ref` (`DateRangeInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the range field; pass `0` for the start endpoint and `1` for the end endpoint. |
| `blur` | `() => void` | Blurs the active endpoint or field. |

### DateRangePicker Props

Use `DateRangePicker` or `DateRange.Picker` for a standalone range panel. The calendar grid supports arrow-key focus movement that skips disabled dates, while `Home` and `End` move within the current row; moving focus leaves the selection unchanged.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `DateSelection` | - | Controlled range value. |
| `defaultValue` | `DateSelection` | - | Initial uncontrolled range value. |
| `disableConfirm` | `boolean` | `true` | Commits a valid selection immediately when `true`; set to `false` for an explicit confirmation step. If the selection callback synchronously replaces the controlled value or switches to explicit confirmation, the original proposal does not commit immediately. |
| `type` | `'date' \| 'year' \| 'quarter' \| 'month' \| 'week'` | `'date'` | Range selection granularity. |
| `showTime` | `boolean` | `false` | Enables time selection; consecutive wheel edits use the latest draft and recheck disabled times. |
| `rangeGrouping` | `'part' \| 'endpoint'` | `'part'` | Arranges range selection by logical part or by endpoint. |
| `exchangeTime` | `boolean` | - | Swaps endpoint times along with dates when normalizing reversed selections. |
| `format` | `string \| ((date: Date) => string)` | - | Display format configuration. |
| `valueFormat` | `string` | - | Serialization format for string models. |
| `timeZone` | `string` | - | IANA time zone; editing one endpoint preserves the other unchanged `Date` or timestamp including milliseconds and repeated-hour occurrence. |
| `min` | `DateValue` | - | Minimum selectable date or time. |
| `max` | `DateValue` | - | Maximum selectable date or time. |
| `disabledDate` | `(date: Date, side: DateSide) => boolean` | - | Disables specific dates, receiving the candidate date and current endpoint. |
| `disabledTime` | `(date: Date, side: DateSide) => DateDisabledTime` | - | Disables specific time units, receiving the candidate date and current endpoint. |
| `timePickerProps` | `DateTimePickerOptions` | - | Configures time columns, clock format, and initial endpoint times (single value or `[start, end]` array). |
| `pickerValue` | `DateSelection` | - | Controlled visible calendar viewport; follows the value supplied by the caller. |
| `defaultPickerValue` | `DateSelection` | - | Initial uncontrolled visible viewport; consecutive arrow clicks advance both uncontrolled months per click. |
| `shortcuts` | `readonly DateShortcut[]` | `[]` | Preset shortcut ranges; if a shortcut factory synchronously replaces the controlled value, its return value is discarded. |
| `shortcutsPosition` | `'left' \| 'bottom' \| 'right'` | `'bottom'` | Placement of the shortcuts bar. |
| `previewShortcut` | `boolean` | `true` | Previews shortcut ranges on hover or focus. |
| `dayStartOfWeek` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` | First weekday (`0` for Sunday). |
| `showCurrent` | `boolean` | `true` | Highlights today in the grid. |
| `abbreviation` | `boolean` | `true` | Uses abbreviated weekday labels. |
| `disabled` | `boolean \| readonly boolean[]` | `false` | Disables the panel globally or per endpoint. |
| `readonly` | `boolean` | `false` | Marks the panel read-only. |
| `emptyValue` | `DateSelection \| (() => DateSelection)` | - | Fallback empty value. |

### DateRangePicker Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `dateRender` | `(scope: { date: Date; type?: 'start' \| 'end' }) => ReactNode` | Custom renderer for individual date cells. |
| `renderExtra` | `() => ReactNode` | Custom extra content rendered in the panel body. |
| `actions` | `(scope: DateActionScope) => ReactNode` | Custom renderer for the panel action bar. |

### DateRangePicker Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | Emits committed range updates. |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Fires on draft range selection. |
| `onChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Fires when the committed range value changes. |
| `onConfirm` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Fires upon successful confirmation. |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | Reports the proposed viewport value during calendar navigation before `onPickerValueChange`. |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Reports viewport `Date` objects and formatted display text during calendar navigation. |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | Fires when a shortcut range is selected. |

### DateRangePicker Ref

`ref` (`DateRangePickerInstance`, `HTMLDivElement`) points to the standalone range panel root `div` element.
