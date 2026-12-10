# Date

- [Date text entry](__demos__/DateTextEntry.en-US.tsx)
- [Current date and range selection](__demos__/DateCurrentRange.en-US.tsx)
- [Responsive date panels](__demos__/ResponsiveDatePanels.en-US.tsx)

Use `valueFormat="timestamp"` for millisecond values or `valueFormat="Date"` for date objects. If `0` is your empty sentinel, include it in `emptyValues` and set `emptyValue={0}`. [Date model formats](__demos__/DateModelFormats.en-US.tsx)

[Date selection limits](__demos__/DateSelectionLimits.en-US.tsx)

[Rejected controlled close](__demos__/RejectedClose.en-US.tsx)

[Shortcuts and controlled calendar viewport](__demos__/DateFieldTools.en-US.tsx)

[Field example](__demos__/DateExample.en-US.tsx)

Use `onValueChange(value)` to update a controlled field or standalone picker. Use `onChange(value, dates, texts)` when you also need parsed dates and display text. When both callbacks are supplied, `onValueChange` runs first.

Import `Date`, `DatePicker`, `dateProps` and `datePickerProps` from `@cedar-design/ui-react/date`. Import `@cedar-design/ui-react/date/style` when using these controls on their own.

In a single-date panel, Now commits the current date by default. With `disableConfirm={false}`, Now updates the draft and Confirm applies it. Multiple selection hides Now. In single selection, set `showNowButton={false}` to hide it.

In direct editing mode, set `openTriggerTarget="icon"` to open the panel by clicking the trigger icon. Keyboard users can still press Arrow Down in the input. The default `"field"` mode also lets users select and copy text. [Complete panel trigger example](__demos__/OpenTriggerTarget.en-US.tsx)

[Controlled popup placement](__demos__/PopupPlacement.en-US.tsx)

Use `Date` for a field that accepts typed dates. Set `format` for the displayed text and `valueFormat` for the model. Pass `emptyValue={() => null}` to emit `null` when the user clears the field. The field calls the function when it clears the value. [Complete date field example](./__demos__/DateFieldDemo.en-US.tsx)

`Date.Picker` and `DatePicker` are the same standalone calendar panel. The panel commits a selection immediately by default. Pass `disableConfirm={false}` to preview a selection before confirming. Set `dayStartOfWeek` to a number from 0 for Sunday through 6 for Saturday. [Complete panel example](./__demos__/DatePickerDemo.en-US.tsx)

Each calendar uses its own first day of the week. Month names follow the current display language, while `valueFormat` uses stable English month names in model values. [Locale and week-start isolation example](./__demos__/DateLocaleIsolation.en-US.tsx)

Configure the field and panel independently. For example, `Date.setPropsDefaults({ placeholder: "Delivery date" })` sets the field placeholder. `DatePicker.setPropsDefaults({ shortcutsPosition: "right" })` positions panel shortcuts on the right. Explicit component props take precedence. Pass `undefined` for a configured key to restore its original default.

## DatePicker

Use the year or month in the calendar header to jump to another period. Choose a year, then a month, and finally the delivery date.

[Panel options and interaction example](__demos__/DatePickerOptions.en-US.tsx)

[Shortcuts for date and range panels](__demos__/DatePanelTools.en-US.tsx)

[Standalone panel example](__demos__/DatePickerExample.en-US.tsx)

[Combine overnight delivery dates and times](./__demos__/DeliveryDateTimeUtilities.en-US.tsx)

## Customize field buttons

In direct edit mode, `renderSuffixIcon` receives `focus` and `popupOpen` and renders inside the native button. `renderClearIcon` provides `buttonProps` and `clear(event)`. [Customize the open and clear buttons](./__demos__/DateFieldIcons.en-US.tsx)

## Customize selected content

`renderSelected` replaces the default input in direct edit mode. The instance’s `focus()` method focuses the named calendar button. Press Enter to open the panel. [Custom selected content](./__demos__/DateSelectedSummary.en-US.tsx)

## Custom trigger

In direct edit mode, `renderTrigger` replaces the field trigger. Spread `buttonProps` on a native button to keep its label, keyboard controls, and panel association. The callback also provides `value`, `text`, and `open`. [Custom trigger](__demos__/CustomDateTrigger.en-US.tsx)
