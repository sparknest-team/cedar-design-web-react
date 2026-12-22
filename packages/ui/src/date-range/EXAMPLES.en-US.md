Select a start and an end date. Values are stored in that order. Lock either endpoint to edit only the other.

## Basic examples

### Date Range

Use the arrow keys to navigate dates and Escape to close a popup.

<demo src="./__demos__/DateRangeExample.en-US.tsx"></demo>

### Date Time Range

<demo src="./__demos__/DateRangeShowTime.en-US.tsx"></demo>

### Formatted Value

Include the year in `valueFormat` when the input shows only month and day but the saved dates can span years.

<demo src="./__demos__/DateRangeStringValues.en-US.tsx"></demo>

### Month Range

<demo src="./__demos__/DateRangeMonth.en-US.tsx"></demo>

### Year Range

<demo src="./__demos__/DateRangeYear.en-US.tsx"></demo>

### Quarter Range

<demo src="./__demos__/QuarterRange.en-US.tsx"></demo>

### Week Range

<demo src="./__demos__/DateRangeWeek.en-US.tsx"></demo>

## Range grouping and rules

### Range grouping

Edit by endpoint to change one side at a time. When choosing in reverse on the dual calendar, `exchangeTime` controls whether the times swap with the dates.

<demo src="./__demos__/RangeGrouping.en-US.tsx"></demo>

### Boundaries

Disabled-date rules apply to the endpoints. A range between two selectable endpoints may include disabled dates.

<demo src="./__demos__/DateRangeLimits.en-US.tsx"></demo>

## Appearance and date presentation

### Appearance configuration comparison

<demo src="./__demos__/DateRangeAppearance.en-US.tsx"></demo>

### Mode Overview

<demo src="./__demos__/DateRangeTypes.en-US.tsx"></demo>

### Separator

<demo src="./__demos__/DateRangeSeparator.en-US.tsx"></demo>

## Value model and text input

### Text Entry

<demo src="../date/__demos__/DateTextEntry.en-US.tsx"></demo>

## Interaction and field configuration

### Interaction state comparison

<demo src="./__demos__/DateRangeStateLab.en-US.tsx"></demo>

### Rejected Close

<demo src="./__demos__/RejectedClose.en-US.tsx"></demo>

### Field Panel Tools

<demo src="./__demos__/DateRangeFieldTools.en-US.tsx"></demo>

### Entry Boundary

Panel selections update a draft. When confirmation is required, cancelling keeps the original value.

<demo src="./__demos__/DateRangeEntryBoundary.en-US.tsx"></demo>

### Passthrough Options

<demo src="./__demos__/PopupPlacement.en-US.tsx"></demo>

### Copying and editing

Use `icon` to select and copy text in the input. Open the panel with the icon or keyboard.

<demo src="./__demos__/OpenTriggerTarget.en-US.tsx"></demo>

## DateRangePicker {#date-range-picker}

### Basic examples

#### Basic usage

<demo src="./__demos__/DateRangePickerExample.en-US.tsx"></demo>

### Range grouping

Edit by endpoint to change one side at a time. When choosing in reverse on the dual calendar, `exchangeTime` controls whether the times swap with the dates.

<demo src="./__demos__/DateRangePickerGrouping.en-US.tsx"></demo>

#### Quarter range

<demo src="./__demos__/DateRangePickerQuarter.en-US.tsx"></demo>

### Date views and presentation

#### Mode

<demo src="./__demos__/DateRangePickerModes.en-US.tsx"></demo>

#### Responsive Panels

<demo src="../date/__demos__/ResponsiveDatePanels.en-US.tsx"></demo>

### Time and selection rules

#### Disabled Parts

<demo src="./__demos__/DateRangePickerDisabledParts.en-US.tsx"></demo>

#### Show Time

<demo src="./__demos__/DateRangePickerShowTime.en-US.tsx"></demo>

#### Endpoint Lock

A locked endpoint keeps its value. If editing the other endpoint reverses the range, correct it before confirming.

<demo src="./__demos__/DateRangePickerEndpointLock.en-US.tsx"></demo>
