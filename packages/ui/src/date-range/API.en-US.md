## API

Import `DateRange`, `DateRangePicker`, and their prop and instance types from `@cedar-design/ui-react/date-range`. Import `@cedar-design/ui-react/date-range/style` for component styles.

With `showTime`, the footer button shows both times in `part` mode or the active endpoint’s time in `endpoint` mode; when no time is available it shows “Select time”. In the time view, the footer button shows the corresponding dates and clicking it returns to the calendar with the selection preserved. The footer uses `HH:mm:ss` by default independently of the field’s `format`; set `timePickerProps.format` to configure the footer clock format, endpoint clock labels, and time columns (for example, `'hh:mm A'` shows a 12-hour clock, hides seconds, and preserves existing model seconds when editing minutes). `timePickerProps.defaultValue` supplies an initial clock time for empty endpoints as either a single shared value or a `[start, end]` array, while existing selections take precedence.

On the field, supplying the `value` prop opts into controlled mode even when its value is `undefined`; omit `value` and set `defaultValue` for an uncontrolled field. For `Date` and timestamp endpoints, choosing a time within the same repeated hour preserves the endpoint's offset in both the system time zone and an explicit `timeZone`. Choosing a new calendar date preserves the selected clock including milliseconds, and reselecting the same date preserves the existing occurrence of a repeated local time.

### DateRange Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled date-range value (supplying `value` enables controlled mode even when `undefined`). | `DateSelection` | - |
| `defaultValue` | Initial uncontrolled date-range value. | `DateSelection` | - |
| `type` | Calendar selection granularity. | `'date' \| 'year' \| 'quarter' \| 'month' \| 'week'` | `'date'` |
| `showTime` | Enables selecting times of day for the range endpoints. | `boolean` | `false` |
| `rangeGrouping` | Arranges range editing by logical date/time part (`'part'`) or by start/end endpoint (`'endpoint'`). | `'part' \| 'endpoint'` | `'part'` |
| `exchangeTime` | Controls whether endpoint clock times swap along with dates when reversed endpoints are normalized. | `boolean` | - |
| `format` | Display and typed-input parsing format. | `string \| ((date: Date) => string)` | - |
| `valueFormat` | Serialization format for string models. | `string` | - |
| `timeZone` | IANA time zone identifier. Editing one endpoint preserves the other unchanged `Date` or timestamp, including its milliseconds and its occurrence in a repeated hour. | `string` | - |
| `min` | Minimum selectable date or instant. | `DateValue` | - |
| `max` | Maximum selectable date or instant. | `DateValue` | - |
| `disabledDate` | Disables specific dates, receiving the candidate date and current endpoint (`'start'` or `'end'`). | `(date: Date, side: DateSide) => boolean` | - |
| `disabledTime` | Disables specific time units, receiving the candidate date and current endpoint. | `(date: Date, side: DateSide) => DateDisabledTime` | - |
| `timePickerProps` | Time picker options (`format`, `defaultValue`, `step`, `use12Hours`, `hideDisabledOptions`). | `DateTimePickerOptions` | `{}` |
| `editMode` | Editing presentation mode: direct anchored popup or click/double-click deferred editor. | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled open state of the popup or deferred editor. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled open state. | `boolean` | `false` |
| `openTriggerTarget` | Chooses whether clicking the field or only the trailing icon opens the editor. | `'field' \| 'icon'` | `'field'` |
| `inputEditable` | Controls whether direct endpoint inputs accept manual typing. | `boolean` | `true` |
| `popupContainer` | Mount container set on the field; top-level setting takes precedence, including `false` for inline mounting. | `PopupContainer` | - |
| `popupProps` | Direct-mode popup appearance and positioning options (set open state and callbacks on the field). In a short viewport, the direct editor scrolls the panel body and keeps actions visible. | `DateRangePopupOptions` | `{}` |
| `dateRangePickerProps` | Presentation options forwarded to the hosted range panel; set model, rules, events, `rangeGrouping`, and `showNowButton` directly on `DateRange`. | `DateRangePickerOptions` | `{}` |
| `disabled` | Disables editing globally or per `[start, end]` endpoint. In direct mode, a disabled native `fieldset` closes the calendar and discards calendar and text drafts; controls in the first `legend` follow the native exception. | `boolean \| readonly boolean[]` | - |
| `readOnly` | Allows reading while preventing edits. | `boolean` | - |
| `readPretty` | Switches to formatted read-only text presentation. | `boolean` | - |
| `size` | Size applied to both the direct field and the delayed editor trigger. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `variant` | Direct field visual variant. | `'filled' \| 'outline' \| 'standard'` | - |
| `hint` | Enables floating hint presentation on the direct field. | `boolean` | - |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | Displays loading feedback while keeping the editor trigger available. | `boolean` | `false` |
| `loadingMode` | Loading indicator style. | `'default' \| 'line'` | `'default'` |
| `placeholder` | Shared placeholder string or `[startPlaceholder, endPlaceholder]` tuple. | `string \| readonly string[]` | - |
| `separator` | Plain-text separator between start and end inputs. | `string` | `' ~ '` |
| `clearable` | Enables the clear control. | `boolean` | `true` |
| `emptyValue` | Value written when clearing. A direct clear is cancelled if the `emptyValue` factory synchronously replaces the controlled value, locks an endpoint, or unmounts the field. | `DateSelection \| (() => DateSelection)` | - |
| `emptyValues` | Incoming values treated as empty. | `readonly unknown[]` | - |
| `emptyText` | Fallback text displayed for empty values in `readPretty` mode. | `string` | `'-'` |
| `beforeCommit` | Guards an explicit editor save, receiving `{ value, previousValue }`, a `done` callback, and a context with an `AbortSignal`. | `CommitGuard<DateSelection>` | - |
| `disableConfirm` | Commits a valid range immediately without requiring explicit confirmation when `true`. | `boolean` | `false` |
| `pickerValue` | Controlled visible calendar viewport value. | `DateSelection` | - |
| `defaultPickerValue` | Initial uncontrolled visible calendar viewport value. | `DateSelection` | - |
| `shortcuts` | Preset range shortcuts shown in the panel. | `readonly DateShortcut[]` | `[]` |
| `shortcutsPosition` | Placement of the shortcuts bar. | `'left' \| 'bottom' \| 'right'` | `'bottom'` |
| `previewShortcut` | Previews shortcut ranges on hover or focus. | `boolean` | `true` |
| `dayStartOfWeek` | First weekday (`0` for Sunday). | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` |
| `showCurrent` | Marks today's date in the grid. | `boolean` | `true` |
| `abbreviation` | Uses abbreviated weekday labels. | `boolean` | `true` |

### DateRange Slots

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

### DateRange Events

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

### DateRange Methods

Access focus controls via `ref` (`DateRangeInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the range field; pass `0` for the start endpoint and `1` for the end endpoint. |
| `blur` | `() => void` | Blurs the active endpoint or field. |

### DateRangePicker Props

Use `DateRangePicker` or `DateRange.Picker` for a standalone range panel. The calendar grid supports arrow-key focus movement that skips disabled dates, while `Home` and `End` move within the current row; moving focus leaves the selection unchanged.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled range value. | `DateSelection` | - |
| `defaultValue` | Initial uncontrolled range value. | `DateSelection` | - |
| `disableConfirm` | Commits a valid selection immediately when `true`; set to `false` for an explicit confirmation step. If the selection callback synchronously replaces the controlled value or switches to explicit confirmation, the original proposal does not commit immediately. | `boolean` | `true` |
| `type` | Range selection granularity. | `'date' \| 'year' \| 'quarter' \| 'month' \| 'week'` | `'date'` |
| `showTime` | Enables time selection; consecutive wheel edits use the latest draft and recheck disabled times. | `boolean` | `false` |
| `rangeGrouping` | Arranges range selection by logical part or by endpoint. | `'part' \| 'endpoint'` | `'part'` |
| `exchangeTime` | Swaps endpoint times along with dates when normalizing reversed selections. | `boolean` | - |
| `format` | Display format configuration. | `string \| ((date: Date) => string)` | - |
| `valueFormat` | Serialization format for string models. | `string` | - |
| `timeZone` | IANA time zone; editing one endpoint preserves the other unchanged `Date` or timestamp including milliseconds and repeated-hour occurrence. | `string` | - |
| `min` | Minimum selectable date or time. | `DateValue` | - |
| `max` | Maximum selectable date or time. | `DateValue` | - |
| `disabledDate` | Disables specific dates, receiving the candidate date and current endpoint. | `(date: Date, side: DateSide) => boolean` | - |
| `disabledTime` | Disables specific time units, receiving the candidate date and current endpoint. | `(date: Date, side: DateSide) => DateDisabledTime` | - |
| `timePickerProps` | Configures time columns, clock format, and initial endpoint times (single value or `[start, end]` array). | `DateTimePickerOptions` | - |
| `pickerValue` | Controlled visible calendar viewport; follows the value supplied by the caller. | `DateSelection` | - |
| `defaultPickerValue` | Initial uncontrolled visible viewport; consecutive arrow clicks advance both uncontrolled months per click. | `DateSelection` | - |
| `shortcuts` | Preset shortcut ranges; if a shortcut factory synchronously replaces the controlled value, its return value is discarded. | `readonly DateShortcut[]` | `[]` |
| `shortcutsPosition` | Placement of the shortcuts bar. | `'left' \| 'bottom' \| 'right'` | `'bottom'` |
| `previewShortcut` | Previews shortcut ranges on hover or focus. | `boolean` | `true` |
| `dayStartOfWeek` | First weekday (`0` for Sunday). | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` |
| `showCurrent` | Highlights today in the grid. | `boolean` | `true` |
| `abbreviation` | Uses abbreviated weekday labels. | `boolean` | `true` |
| `disabled` | Disables the panel globally or per endpoint. | `boolean \| readonly boolean[]` | `false` |
| `readonly` | Marks the panel read-only. | `boolean` | `false` |
| `emptyValue` | Fallback empty value. | `DateSelection \| (() => DateSelection)` | - |

### DateRangePicker Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `dateRender` | `(scope: { date: Date; type?: 'start' \| 'end' }) => ReactNode` | Custom renderer for individual date cells. |
| `renderExtra` | `() => ReactNode` | Custom extra content rendered in the panel body. |
| `actions` | `(scope: DateActionScope) => ReactNode` | Custom renderer for the panel action bar. |

### DateRangePicker Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | Emits committed range updates. |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Fires on draft range selection. |
| `onChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Fires when the committed range value changes. |
| `onConfirm` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Fires upon successful confirmation. |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | Reports the proposed viewport value during calendar navigation before `onPickerValueChange`. |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Reports viewport `Date` objects and formatted display text during calendar navigation. |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | Fires when a shortcut range is selected. |

### DateRangePicker Methods

`ref` (`DateRangePickerInstance`, `HTMLDivElement`) points to the standalone range panel root `div` element.

## Types

```ts
import {
  DateRangePicker,
  DateRange,
  type DateDisabledTime,
  type DateRangeEmits,
  type DateRangeInstance,
  type DateRangePickerEmits,
  type DateRangePickerInstance,
  type DateRangePickerOptions,
  type DateRangePickerProps,
  type DateRangePickerType,
  type DateRangePopupOptions,
  type DateRangeProps,
  type DateRangeType,
  type DateRules,
  type DateSide,
  type DateSuffixIconScope,
  type DateTimePickerOptions,
  type DateTriggerScope,
  type DateValue,
  type DateValueOptions,
} from '@cedar-design/ui-react'
```

```ts
export type DateRangePickerInstance = HTMLDivElement
export type DateRangeType = NonNullable<import("../date/DateField").DateRangeProps["type"]>
export type DateRangePickerType = NonNullable<import("../date/DatePicker").DateRangePickerProps["type"]>
```

## CSS Variables

The table lists range-specific variables. For shared calendar cells and the today indicator, see [Date CSS variables](/en/components/date/#css-variables).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                                     | Default / condition                                     | Affected styles    |
| ------------------------------------------------------------ | ------------------------------------------------------- | ------------------ |
| `--c-date-picker-cell-background-color-hover-in-range`       | `var(--c-sys-color-fill-subtle)`                                 | `background-color` |
| `--c-date-picker-cell-background-color-in-range`             | `var(--c-color-primary-light-1)`                        | `background-color` |
| `--c-date-picker-cell-hover-range-boundary-background-color` | `var(--c-sys-color-fill-subtle)`                                 | `background-color` |
| `--c-date-picker-cell-hover-range-boundary-text-color`       | `var(--c-sys-color-content-primary)`                                 | `color`            |
| `--c-date-picker-cell-range-boundary-background-color`       | `var(--c-primary-6)`                                    | `background-color` |
| `--c-date-picker-cell-range-boundary-text-color`             | `var(--c-color-white)`                                  | `color`            |
| `--c-date-picker-range-panel-min-width`                      | `224px`                                                 | `min-width`        |
| `--c-date-picker-range-popover-width`                        | `calc(var(--c-date-picker-panel-date-width) * 2 + 2px)` | `flex`, `width`    |
| `--c-date-picker-week-range-popover-width`                   | `calc(var(--c-date-picker-panel-week-width) * 2 + 2px)` | `flex`, `width`    |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-date-picker-cell-hover-range-boundary-text-color: var(--c-sys-color-content-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
