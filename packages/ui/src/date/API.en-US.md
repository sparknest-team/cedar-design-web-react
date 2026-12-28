## API

Import `Date`, `DatePicker`, and their prop and instance types from `@cedar-design/ui-react/date`. Import `@cedar-design/ui-react/date/style` for component styles.

On the field, supplying the `value` prop opts into controlled mode even when its value is `undefined`; omit `value` and set `defaultValue` for an uncontrolled field. Choosing a new calendar date preserves the selected clock time, including milliseconds; for `Date` and timestamp models, reselecting the same date also preserves the existing occurrence of a repeated local time.

### Date Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled field value (supplying `value` enables controlled mode even when `undefined`). | `DateSelection` | - |
| `defaultValue` | Initial uncontrolled field value. | `DateSelection` | - |
| `type` | Calendar selection granularity. | `'date' \| 'year' \| 'quarter' \| 'month' \| 'week'` | `'date'` |
| `showTime` | Enables selecting a time of day alongside the date. | `boolean` | `false` |
| `multiple` | Enables multi-date selection. | `boolean` | `false` |
| `format` | Display and typed-input parsing format. | `string \| ((date: Date) => string)` | - |
| `valueFormat` | Output serialization format for model strings. | `string` | - |
| `timeZone` | IANA time zone identifier. `Date` objects and timestamps identify instants, while strings represent local time in the chosen zone; nonexistent skipped times are rejected and ambiguous repeated times use the earlier occurrence. | `string` | - |
| `min` | Minimum selectable date or instant. | `DateValue` (`Date \| string \| number`) | - |
| `max` | Maximum selectable date or instant. | `DateValue` (`Date \| string \| number`) | - |
| `disabledDate` | Disables specific calendar dates, receiving the candidate date and current endpoint. | `(date: Date, side: DateSide) => boolean` | - |
| `disabledTime` | Disables specific hours, minutes, or seconds, receiving the candidate date and current endpoint. | `(date: Date, side: DateSide) => DateDisabledTime` | - |
| `timePickerProps` | Time column options (`format`, `defaultValue`, `step`, `use12Hours`, `hideDisabledOptions`). | `DateTimePickerOptions` | `{}` |
| `editMode` | Editing presentation mode: direct anchored calendar or click/double-click deferred editor. | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled open state of the calendar popup or deferred editor. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled open state. | `boolean` | `false` |
| `openTriggerTarget` | Chooses whether clicking the whole field or only the trailing icon opens the editor. | `'field' \| 'icon'` | `'field'` |
| `inputEditable` | Controls whether direct input accepts manual typing. | `boolean` | `true` |
| `popupContainer` | Mount container set on the field; takes precedence over `popupProps.popupContainer`, including `false` for inline mounting. | `PopupContainer` | - |
| `popupProps` | Direct-mode popup appearance and positioning options (check with `DatePopupOptions`; set open state and callbacks on the field itself). In a short viewport, the direct editor scrolls the panel body while keeping action buttons visible. | `DatePopupOptions` | `{}` |
| `datePickerProps` | Presentation options forwarded to the hosted calendar panel; supply model, rules, and events directly on `Date`. | `DatePickerOptions` | `{}` |
| `disabled` | Disables editing. A disabled native `fieldset` closes the deferred editor and discards its draft (in icon-triggered mode, the edit button hides while the date summary remains readable); in direct mode, a disabled `fieldset` closes the calendar and discards calendar and text drafts. Controls inside the first `legend` follow the native HTML exception. | `boolean` | - |
| `readOnly` | Allows reading while preventing edits. | `boolean` | - |
| `readPretty` | Switches to formatted read-only text presentation. | `boolean` | - |
| `size` | Size applied to both the direct field and the delayed editor trigger. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `variant` | Direct field visual variant. | `'filled' \| 'outline' \| 'standard'` | - |
| `hint` | Enables floating hint presentation on the direct field. | `boolean` | - |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | Shows loading feedback while keeping the editor trigger available. | `boolean` | `false` |
| `loadingMode` | Loading indicator mode. | `'default' \| 'line'` | `'default'` |
| `placeholder` | Placeholder text when empty. | `string` | - |
| `separator` | Separator text used when formatting multiple dates. | `string` | `', '` |
| `clearable` | Enables the clear control. | `boolean` | `true` |
| `emptyValue` | Value written when clearing. A direct clear is cancelled if the `emptyValue` factory synchronously replaces the controlled value, locks an endpoint, or unmounts the field. | `DateSelection \| (() => DateSelection)` | - |
| `emptyValues` | Incoming values treated as empty. | `readonly unknown[]` | - |
| `emptyText` | Fallback text displayed for empty values in `readPretty` mode. | `string` | `'-'` |
| `beforeCommit` | Guards an explicit editor save, receiving `{ value, previousValue }`, a `done` callback, and a context with an `AbortSignal`. | `CommitGuard<DateSelection>` | - |
| `disableConfirm` | Commits valid selections immediately without an explicit Confirm button when `true`. | `boolean` | `false` |
| `pickerValue` | Controlled visible calendar viewport date. | `DateSelection` | - |
| `defaultPickerValue` | Initial uncontrolled visible calendar viewport date. | `DateSelection` | - |
| `shortcuts` | Preset shortcut entries shown in the panel. | `readonly DateShortcut[]` | `[]` |
| `shortcutsPosition` | Placement of the shortcuts bar. | `'left' \| 'bottom' \| 'right'` | `'bottom'` |
| `previewShortcut` | Previews a shortcut's date on hover or focus. | `boolean` | `true` |
| `dayStartOfWeek` | First weekday (`0` for Sunday, `1` for Monday). | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` |
| `showCurrent` | Marks today's cell in the calendar grid. | `boolean` | `true` |
| `showNowButton` | Shows the Now / Today action button in the panel footer. | `boolean` | `true` |
| `abbreviation` | Uses abbreviated weekday headings. | `boolean` | `true` |

### Date Slots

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

### Date Events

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

### Date Methods

Access focus controls via `ref` (`DateInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the field (for ranges, pass `0` for start and `1` for end). |
| `blur` | `() => void` | Blurs the field. |

### DatePicker Props

Use `DatePicker` or `Date.Picker` for a standalone calendar panel. The calendar grid supports arrow-key focus movement that skips disabled dates, while `Home` and `End` move within the current row; moving focus leaves the selection unchanged.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled selected value. | `DateSelection` | - |
| `defaultValue` | Initial uncontrolled value. | `DateSelection` | - |
| `disableConfirm` | Commits valid selections immediately when `true`; set to `false` for an explicit confirmation step. If the selection callback synchronously replaces the controlled value or switches to explicit confirmation, the original proposal does not commit immediately. | `boolean` | `true` |
| `type` | Calendar selection granularity. | `'date' \| 'year' \| 'quarter' \| 'month' \| 'week'` | `'date'` |
| `showTime` | Enables time-of-day wheel columns; consecutive wheel edits use the latest draft and recheck disabled times. | `boolean` | `false` |
| `multiple` | Enables multiple date selection. | `boolean` | `false` |
| `format` | Display format string or formatter callback. | `string \| ((date: Date) => string)` | - |
| `valueFormat` | Serialization format for string models. | `string` | - |
| `timeZone` | IANA time zone; `Date` objects and timestamps identify instants, strings represent local time in the zone, nonexistent times are rejected, and ambiguous strings use the earlier occurrence. | `string` | - |
| `min` | Minimum selectable date or time. | `DateValue` | - |
| `max` | Maximum selectable date or time. | `DateValue` | - |
| `disabledDate` | Disables specific dates, receiving the candidate date and current endpoint. | `(date: Date, side: DateSide) => boolean` | - |
| `disabledTime` | Disables specific time units, receiving the candidate date and current endpoint. | `(date: Date, side: DateSide) => DateDisabledTime` | - |
| `timePickerProps` | Configures time columns: `timePickerProps.format` chooses time columns and clock format (for example, `'hh:mm A'` shows a 12-hour clock with AM/PM, omits seconds, and preserves existing model seconds when editing minutes); `timePickerProps.defaultValue` supplies the initial clock time for an empty `showTime` panel (strings use `timePickerProps.format`, opening leaves the model unchanged, and the first date selection adopts this clock time). | `DateTimePickerOptions` | - |
| `pickerValue` | Controlled visible calendar viewport page. | `DateSelection` | - |
| `defaultPickerValue` | Initial uncontrolled visible calendar page; in uncontrolled mode each arrow click advances from the latest viewport. | `DateSelection` | - |
| `shortcuts` | Shortcut definitions shown in the panel. | `readonly DateShortcut[]` | `[]` |
| `shortcutsPosition` | Placement of the shortcuts bar. | `'left' \| 'bottom' \| 'right'` | `'bottom'` |
| `previewShortcut` | Previews shortcut dates on hover or focus. | `boolean` | `true` |
| `dayStartOfWeek` | First weekday (`0` for Sunday). | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` |
| `showCurrent` | Highlights today in the grid. | `boolean` | `true` |
| `showNowButton` | Shows the Now / Today footer button. | `boolean` | `true` |
| `abbreviation` | Uses abbreviated weekday labels. | `boolean` | `true` |
| `disabled` | Disables panel interaction. | `boolean \| readonly boolean[]` | `false` |
| `readonly` | Marks the panel read-only. | `boolean` | `false` |
| `emptyValue` | Fallback empty value. | `DateSelection \| (() => DateSelection)` | - |

### DatePicker Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `dateRender` | `(scope: { date: Date; type?: 'start' \| 'end' }) => ReactNode` | Custom renderer for individual date cells. |
| `renderExtra` | `() => ReactNode` | Custom extra content rendered in the panel body. |
| `actions` | `(scope: DateActionScope) => ReactNode` | Custom renderer for the panel action bar. |

### DatePicker Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | Emits committed model updates. |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Fires on draft selection; unmounting the picker synchronously inside `onSelect` cancels the pending selection. |
| `onChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Fires when the committed value changes. |
| `onConfirm` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Fires upon successful confirmation. |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | Reports the proposed viewport value during calendar navigation before `onPickerValueChange`. |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | Reports viewport `Date` objects and formatted display text during calendar navigation. |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | Fires when a shortcut is successfully selected. |

### DatePicker Methods

`ref` (`DatePickerInstance`, `HTMLDivElement`) points to the standalone calendar panel root `div` element.

### Date Static Methods

| Method | Signature | Description |
| --- | --- | --- |
| `Date.setPropsDefaults` | `(defaults: Partial<DateProps>) => void` | Sets defaults for the `Date` field and its embedded calendar (including `defaultPickerValue` and `showNowButton`); props passed directly to an instance take precedence. |
| `DatePicker.setPropsDefaults` | `(defaults: Partial<DatePickerProps>) => void` | Sets defaults for standalone `DatePicker` instances. |

## Types

```ts
import {
  DatePicker,
  Date,
  type DateChangeArgs,
  type DateDisabledTime,
  type DateEmits,
  type DateEventPayload,
  type DateInstance,
  type DatePickerEmits,
  type DatePickerInstance,
  type DatePickerOptions,
  type DatePickerProps,
  type DatePickerType,
  type DatePopupOptions,
  type DateProps,
  type DateRules,
  type DateShortcut,
  type DateShortcutsPosition,
  type DateSide,
  type DateSuffixIconScope,
  type DateTimePickerOptions,
  type DateTriggerScope,
  type DateType,
  type DateValue,
  type DateValueOptions,
  type DateWeekStart,
} from '@cedar-design/ui-react'
```

```ts
export type DateWeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6
export type DatePickerInstance = HTMLDivElement
export type DateEventPayload = ReturnType<typeof import("./date-value").dateEventPayload>
export type DateChangeArgs = Parameters<NonNullable<import("./DatePicker").DatePickerProps["onChange"]>>
export type DateShortcutsPosition = "left" | "bottom" | "right"
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                                     | Default / condition                                                                             | Affected styles                                                                                                                                                            |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--c-date-picker-actions-padding`                            | `8px 12px`                                                                                      | `padding`                                                                                                                                                                  |
| `--c-date-picker-body-padding-horizontal`                    | `var(--c-spacing-7)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-body-padding-vertical`                      | `14px`                                                                                          | `padding`                                                                                                                                                                  |
| `--c-date-picker-box-shadow`                                 | `var(--c-shadow1-down)`                                                                         | `box-shadow`                                                                                                                                                               |
| `--c-date-picker-button-confirm-margin-vertical`                | `5px`                                                                                           | `margin`                                                                                                                                                                   |
| `--c-date-picker-cell-background-color-disabled`             | `var(--c-sys-color-surface-muted)`                                                                         | `background-color`                                                                                                                                                         |
| `--c-date-picker-cell-background-color-hover-in-range`       | `var(--c-sys-color-fill-subtle)`                                                                         | `background-color`                                                                                                                                                         |
| `--c-date-picker-cell-background-color-in-range`             | `var(--c-color-primary-light-1)`                                                                | `background-color`                                                                                                                                                         |
| `--c-date-picker-cell-font-size`                             | `var(--c-font-size-body-3)`                                                                     | `font-size`                                                                                                                                                                |
| `--c-date-picker-cell-font-weight-in-view`                   | `var(--c-font-weight-500)`                                                                      | `font-weight`                                                                                                                                                              |
| `--c-date-picker-cell-hover-range-boundary-background-color` | `var(--c-sys-color-fill-subtle)`                                                                         | `background-color`                                                                                                                                                         |
| `--c-date-picker-cell-hover-range-boundary-text-color`       | `var(--c-sys-color-content-primary)`                                                                         | `color`                                                                                                                                                                    |
| `--c-date-picker-cell-range-boundary-background-color`       | `var(--c-primary-6)`                                                                            | `background-color`                                                                                                                                                         |
| `--c-date-picker-cell-range-boundary-text-color`             | `var(--c-color-white)`                                                                          | `color`                                                                                                                                                                    |
| `--c-date-picker-cell-text-color-in-view`                    | `var(--c-sys-color-content-primary)`                                                                         | `color`                                                                                                                                                                    |
| `--c-date-picker-cell-text-color-not-in-view`                | `var(--c-sys-color-content-decorative)`                                                                         | `color`                                                                                                                                                                    |
| `--c-date-picker-container-border-radius`                    | `var(--c-border-radius-md)`                                                                     | `border-radius`                                                                                                                                                            |
| `--c-date-picker-container-min-height`                       | `var(--c-size-15)`                                                                              | `min-height`                                                                                                                                                               |
| `--c-date-picker-datetime-popover-width`                     | `calc(var(--c-date-picker-panel-date-width) + var(--c-date-picker-time-panel-min-width) + 2px)` | `flex`, `width`                                                                                                                                                            |
| `--c-date-picker-footer-button-wrapper-padding-horizontal`      | `var(--c-spacing-4)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-footer-button-wrapper-padding-vertical`        | `3px`                                                                                           | `padding`                                                                                                                                                                  |
| `--c-date-picker-footer-extra-font-size`                     | `var(--c-font-size-body-1)`                                                                     | `font-size`                                                                                                                                                                |
| `--c-date-picker-footer-extra-padding-horizontal`            | `var(--c-spacing-9)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-footer-extra-padding-vertical`              | `var(--c-spacing-4)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-footer-now-height`                          | `var(--c-size-9)`                                                                               | `height`, `line-height`                                                                                                                                                    |
| `--c-date-picker-header-label-border-radius`                 | `var(--c-border-radius-sm)`                                                                     | `border-radius`                                                                                                                                                            |
| `--c-date-picker-header-label-padding`                       | `var(--c-spacing-1)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-header-padding-horizontal`                  | `var(--c-spacing-7)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-header-padding-vertical`                    | `var(--c-spacing-4)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-header-title-font-size`                     | `var(--c-font-size-body-3)`                                                                     | `font-size`                                                                                                                                                                |
| `--c-date-picker-header-title-line-height`                   | `var(--c-size-6)`                                                                               | `line-height`                                                                                                                                                              |
| `--c-date-picker-panel-background-color`                     | `var(--c-sys-color-surface-overlay)`                                                            | `background`                                                                                                                                                               |
| `--c-date-picker-panel-border`                               | `var(--c-sys-color-border-default)`                                                                       | `border`, `border-block-start`                                                                                                                                             |
| `--c-date-picker-panel-border-color`                         | `var(--c-color-neutral-3)`                                                                      | `border`, `border-bottom`, `border-image`, `border-inline-start`, `border-left`, `border-right`, `border-top`                                                              |
| `--c-date-picker-panel-cell-background-color-hover`          | `var(--c-sys-color-fill-default)`                                                                         | `background-color`                                                                                                                                                         |
| `--c-date-picker-panel-cell-background-color-selected`       | `var(--c-primary-6)`                                                                            | `background-color`                                                                                                                                                         |
| `--c-date-picker-panel-cell-border-radius`                   | `var(--c-date-picker-panel-cell-circle-height)`                                                 | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`                                                                 |
| `--c-date-picker-panel-cell-boundary-border-radius`          | `var(--c-date-picker-panel-cell-circle-height)`                                                 | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius`                                                |
| `--c-date-picker-panel-cell-circle-height`                   | `var(--c-size-6)`                                                                               | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius`, `height`, `line-height`, `min-width`, `width` |
| `--c-date-picker-panel-cell-padding-vertical`                | `var(--c-spacing-2)`                                                                            | `padding`, `padding-inline-end`, `padding-inline-start`                                                                                                                    |
| `--c-date-picker-panel-cell-selected-border-radius`          | `var(--c-border-radius-circle)`                                                                 | `border-radius`                                                                                                                                                            |
| `--c-date-picker-panel-cell-text-color-hover`                | `var(--c-sys-color-content-primary)`                                                                         | `color`                                                                                                                                                                    |
| `--c-date-picker-panel-cell-text-color-selected`             | `var(--c-color-white)`                                                                          | `color`                                                                                                                                                                    |
| `--c-date-picker-panel-current-time-dot-color`               | `var(--c-primary-6)`                                                                            | `background-color`                                                                                                                                                         |
| `--c-date-picker-panel-date-width`                           | `265px`                                                                                         | `flex`, `width`                                                                                                                                                            |
| `--c-date-picker-panel-label-background-color-hover`         | `var(--c-sys-color-fill-default)`                                                                         | `background-color`                                                                                                                                                         |
| `--c-date-picker-panel-month-width`                          | `265px`                                                                                         | `width`                                                                                                                                                                    |
| `--c-date-picker-panel-preferred-width`                      | `var(--c-date-picker-popover-width)`                                                            | `flex`, `width`                                                                                                                                                            |
| `--c-date-picker-panel-quarter-width`                        | `265px`                                                                                         | `width`                                                                                                                                                                    |
| `--c-date-picker-panel-border-radius`                        | `8px`                                                                                           | `border-radius`                                                                                                                                                            |
| `--c-date-picker-panel-time-cell-spacing-horizontal`         | `var(--c-spacing-2)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-panel-time-cell-width`                      | `var(--c-size-9)`                                                                               | `width`                                                                                                                                                                    |
| `--c-date-picker-panel-time-padding`                         | `var(--c-spacing-3)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-panel-time-padding-horizontal`              | `var(--c-spacing-5)`                                                                            | `padding-inline-start`                                                                                                                                                     |
| `--c-date-picker-panel-week-width`                           | `298px`                                                                                         | `flex`, `width`                                                                                                                                                            |
| `--c-date-picker-panel-year-width`                           | `265px`                                                                                         | `width`                                                                                                                                                                    |
| `--c-date-picker-popover-gap`                                | `32px`                                                                                          | `max-height`, `max-width`                                                                                                                                                  |
| `--c-date-picker-popover-max-height`                         | `calc(100dvh - var(--c-date-picker-popover-gap))`                                               | `max-height`                                                                                                                                                               |
| `--c-date-picker-popover-width`                              | `calc(var(--c-date-picker-panel-date-width) + 2px)`                                             | `flex`, `width`                                                                                                                                                            |
| `--c-date-picker-preview-outline`                            | `1px dashed var(--c-sys-color-action-primary)`                                                             | `outline`                                                                                                                                                                  |
| `--c-date-picker-quick-time-width`                           | `76px`                                                                                          | `flex`, `grid-template-columns`, `width`                                                                                                                                   |
| `--c-date-picker-range-panel-min-width`                      | `224px`                                                                                         | `min-width`                                                                                                                                                                |
| `--c-date-picker-range-popover-width`                        | `calc(var(--c-date-picker-panel-date-width) * 2 + 2px)`                                         | `flex`, `width`                                                                                                                                                            |
| `--c-date-picker-row-padding-vertical`                       | `var(--c-spacing-1)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-shortcuts-text-color-active`                | `var(--c-sys-color-action-primary)`                                                             | `color`                                                                                                                                                                    |
| `--c-date-picker-shortcuts-column-width`                     | `128px`                                                                                         | `flex`, `width`                                                                                                                                                            |
| `--c-date-picker-shortcuts-inline-item-margin-right`         | `var(--c-spacing-5)`                                                                            | `margin-inline`                                                                                                                                                            |
| `--c-date-picker-shortcuts-inline-item-margin-vertical`      | `5px`                                                                                           | `margin-block`                                                                                                                                                             |
| `--c-date-picker-shortcuts-item-padding-horizontal`          | `var(--c-spacing-7)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-shortcuts-item-padding-vertical`            | `var(--c-spacing-3)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-shortcuts-margin-top`                       | `var(--c-spacing-5)`                                                                            | `margin`                                                                                                                                                                   |
| `--c-date-picker-shortcuts-max-height`                       | `300px`                                                                                         | `max-height`                                                                                                                                                               |
| `--c-date-picker-shortcuts-placement-item-margin-vertical`   | `5px`                                                                                           | `margin`                                                                                                                                                                   |
| `--c-date-picker-shortcuts-placement-padding-horizontal`     | `var(--c-spacing-4)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-shortcuts-placement-padding-vertical`       | `5px`                                                                                           | `padding`                                                                                                                                                                  |
| `--c-date-picker-shortcuts-width`                            | `106px`                                                                                         | `width`                                                                                                                                                                    |
| `--c-date-picker-switch-icon-background-color`               | `var(--c-sys-color-surface-overlay)`                                                                       | `background-color`                                                                                                                                                         |
| `--c-date-picker-switch-icon-background-color-hover`         | `var(--c-sys-color-fill-default)`                                                                         | `background-color`                                                                                                                                                         |
| `--c-date-picker-switch-icon-border-radius`                  | `var(--c-border-radius-circle)`                                                                 | `border-radius`                                                                                                                                                            |
| `--c-date-picker-switch-icon-color`                          | `var(--c-sys-color-content-secondary)`                                                                         | `color`                                                                                                                                                                    |
| `--c-date-picker-switch-icon-font-size`                      | `var(--c-font-size-body-1)`                                                                     | `font-size`                                                                                                                                                                |
| `--c-date-picker-switch-icon-margin`                         | `var(--c-spacing-1)`                                                                            | `margin-left`, `margin-right`                                                                                                                                              |
| `--c-date-picker-switch-icon-size`                           | `var(--c-size-6)`                                                                               | `height`, `width`                                                                                                                                                          |
| `--c-date-picker-time-panel-min-width`                       | `160px`                                                                                         | `flex`, `min-width`, `width`                                                                                                                                               |
| `--c-date-picker-timepicker-height`                          | `276px`                                                                                         | `height`                                                                                                                                                                   |
| `--c-date-picker-timepicker-title-font-size`                 | `var(--c-font-size-body-3)`                                                                     | `font-size`                                                                                                                                                                |
| `--c-date-picker-timepicker-title-height`                    | `var(--c-size-10)`                                                                              | `height`, `line-height`                                                                                                                                                    |
| `--c-date-picker-today-dot-offset`                           | `var(--c-spacing-1)`                                                                            | `bottom`, `margin-left`                                                                                                                                                    |
| `--c-date-picker-today-dot-size`                             | `var(--c-spacing-2)`                                                                            | `height`, `width`                                                                                                                                                          |
| `--c-date-picker-transition-duration-1`                      | `var(--c-transition-duration-1)`                                                                | `transition`                                                                                                                                                               |
| `--c-date-picker-transition-timing-function-linear`          | `var(--c-transition-timing-function-linear)`                                                    | `transition`                                                                                                                                                               |
| `--c-date-picker-week-list-item-color`                       | `var(--c-sys-color-content-tertiary)`                                                                         | `color`                                                                                                                                                                    |
| `--c-date-picker-week-list-item-height`                      | `var(--c-size-8)`                                                                               | `height`, `line-height`                                                                                                                                                    |
| `--c-date-picker-week-popover-width`                         | `calc(var(--c-date-picker-panel-week-width) + 2px)`                                             | `flex`, `width`                                                                                                                                                            |
| `--c-date-picker-week-range-popover-width`                   | `calc(var(--c-date-picker-panel-week-width) * 2 + 2px)`                                         | `flex`, `width`                                                                                                                                                            |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-date-picker-actions-padding: 8px 12px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
