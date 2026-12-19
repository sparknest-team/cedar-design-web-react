## Basic examples

### Date range

Use the arrow keys to navigate dates and Escape to close a popup.

<demo src="./__demos__/DateRangeExample.en-US.tsx"></demo>

### Date time range

<demo src="./__demos__/DateRangeShowTime.en-US.tsx"></demo>

### Formatted value

Include the year in `valueFormat` when the input shows only month and day but the saved dates can span years.

<demo src="./__demos__/DateRangeStringValues.en-US.tsx"></demo>

### Month range

<demo src="./__demos__/DateRangeMonth.en-US.tsx"></demo>

### Year range

<demo src="./__demos__/DateRangeYear.en-US.tsx"></demo>

### Quarter range

<demo src="./__demos__/QuarterRange.en-US.tsx"></demo>

### Week range

<demo src="./__demos__/DateRangeWeek.en-US.tsx"></demo>

## Range grouping and rules

### Range grouping

Edit by endpoint to change one side at a time. When choosing in reverse on the dual calendar, `exchangeTime` controls whether the times swap with the dates.

<demo src="./__demos__/DateRangeGrouping.en-US.tsx"></demo>

### Boundaries and disabled endpoints

Disabled-date rules apply to the endpoints. A range between two selectable endpoints may include disabled dates.

<demo src="./__demos__/DateRangeLimits.en-US.tsx"></demo>

## Appearance and date presentation

### Appearance configuration comparison

<demo src="./__demos__/DateRangeAppearance.en-US.tsx"></demo>

### Selection types overview

<demo src="./__demos__/DateRangeTypes.en-US.tsx"></demo>

### Custom separator and placeholder

<demo src="./__demos__/DateRangeSeparator.en-US.tsx"></demo>

## Value models and input

### Date text entry

<demo src="../date/__demos__/DateTextEntry.en-US.tsx"></demo>

## Interaction and field configuration

### Interaction state comparison

<demo src="./__demos__/DateRangeStateLab.en-US.tsx"></demo>

### Rejected controlled close

<demo src="./__demos__/RejectedClose.en-US.tsx"></demo>

### Shortcuts and controlled calendar viewport

The field manages its own selected range and reports confirmed changes through `onValueChange`. The example controls the calendar viewport independently through `pickerValue` and `onPickerValueChange`. Hover a shortcut to preview its dates. After the pointer leaves, the preview stays for 100 ms. Click a shortcut, then confirm to save the range.

<demo src="./__demos__/DateRangeFieldTools.en-US.tsx"></demo>

### Field and embedded panel

Panel selections update a draft. When confirmation is required, cancelling keeps the original value.

<demo src="./__demos__/DateRangeEntryBoundary.en-US.tsx"></demo>

### Passthrough option boundaries and precedence

<demo src="./__demos__/PopupPlacement.en-US.tsx"></demo>

### Copying and editing

Use `icon` to select and copy text in the input. Open the panel with the icon or keyboard.

<demo src="./__demos__/OpenTriggerTarget.en-US.tsx"></demo>

## DateRangePicker {#date-range-picker}

### Basic usage

<demo src="./__demos__/DateRangePickerExample.en-US.tsx"></demo>

### Range grouping

Edit by endpoint to change one side at a time. When choosing in reverse on the dual calendar, `exchangeTime` controls whether the times swap with the dates.

<demo src="./__demos__/DateRangePickerGrouping.en-US.tsx"></demo>

### Quarter range

<demo src="./__demos__/DateRangePickerQuarter.en-US.tsx"></demo>

### Selection types

<demo src="./__demos__/DateRangePickerModes.en-US.tsx"></demo>

### Responsive date panels

<demo src="../date/__demos__/ResponsiveDatePanels.en-US.tsx"></demo>

### Disabled parts

<demo src="./__demos__/DateRangePickerDisabledParts.en-US.tsx"></demo>

### Panel with time

<demo src="./__demos__/DateRangePickerShowTime.en-US.tsx"></demo>

### Endpoint lock

A locked endpoint keeps its value. If editing the other endpoint reverses the range, correct it before confirming.

<demo src="./__demos__/DateRangePickerEndpointLock.en-US.tsx"></demo>

## Additional examples

### Lock the range endpoints

<demo src="./__demos__/DateRangeEndpointLocks.en-US.tsx"></demo>

### Custom selected dates

<demo src="./__demos__/DateRangeSelectedSummary.en-US.tsx"></demo>

### Custom open and clear buttons

<demo src="./__demos__/DateRangeFieldIcons.en-US.tsx"></demo>

### Reference state for icon-trigger editing

<demo src="./__demos__/DateRangeReferenceState.en-US.tsx"></demo>

### Custom date trigger

<demo src="./__demos__/CustomDateRangeTrigger.en-US.tsx"></demo>

### Panel options

Choose Embedded time options for a 12-hour clock. Change the end time from 06:00 PM to 06:15 PM. The committed value still includes 34 seconds.

Choose Default times for an empty range, then select December 8 and 10. Confirm to save 09:15 as the start time and 17:45 as the end time.

<demo src="./__demos__/DateRangePickerOptions.en-US.tsx"></demo>

### Current date and range selection

<demo src="../date/__demos__/DateCurrentRange.en-US.tsx"></demo>

### Half-hour quick times

<demo src="./__demos__/QuickTimeChoices.en-US.tsx"></demo>

### Shortcuts for date and range panels

<demo src="../date/__demos__/DatePanelTools.en-US.tsx"></demo>

### Edit the start and end separately

<demo src="./__demos__/DeliveryWindow.en-US.tsx"></demo>

### Date ranges across daylight-saving changes

<demo src="./__demos__/DateRangeTimeZones.en-US.tsx"></demo>

### Edit the second occurrence of a repeated hour

Keep the existing offset when editing an endpoint stored as a timestamp. The minimum excludes the first occurrence of 01:30.

<demo src="./__demos__/DateRangeRepeatedHour.en-US.tsx"></demo>
