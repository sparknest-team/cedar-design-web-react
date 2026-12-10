## Basic examples

### Basic usage

<demo src="./__demos__/TimeRangeExample.en-US.tsx"></demo>

### Range grouping

Compare the paired columns with the endpoint switch. Open the end-time field, adjust its time, and confirm to update the saved range.

<demo src="./__demos__/TimeRangeGrouping.en-US.tsx"></demo>

## Appearance and display

### Size

Compare the five field sizes with the same width.

<demo src="./__demos__/TimeRangeSizes.en-US.tsx"></demo>

### Field appearance

Toggle the floating hint, error state, and border to see how they affect the time field.

<demo src="./__demos__/FieldAppearance.en-US.tsx"></demo>

### Range formats and 12-hour clocks

Compare minutes, seconds, literal text and a 12-hour overnight range. Edit either endpoint and confirm to see the saved value.

<demo src="./__demos__/TimeRangeFormats.en-US.tsx"></demo>

### Placeholder

Provide a different hint for each empty endpoint.

<demo src="./__demos__/TimeRangePlaceholders.en-US.tsx"></demo>

### Show next day

<demo src="./__demos__/OvernightRange.en-US.tsx"></demo>

## Value models and selection rules

### Formats and model values

<demo src="./__demos__/FormatModel.en-US.tsx"></demo>

### Hour, minute and second steps

Try 15-minute and 10-second increments. With either panel display, the saved model uses `HH:mm:ss`.

<demo src="./__demos__/TimeRangeSteps.en-US.tsx"></demo>

### Time bounds

<demo src="./__demos__/TimeBounds.en-US.tsx"></demo>

## Input and state control

### Interaction state comparison

<demo src="./__demos__/TimeRangeStateLab.en-US.tsx"></demo>

### Time text entry

<demo src="./__demos__/TimeRangeTextEntry.en-US.tsx"></demo>

### Default and controlled state

The first field starts from `defaultValue`. Uncheck the options below, then try opening the panel or clearing the range to compare the requests with the state the parent accepts.

<demo src="./__demos__/TimeRangeDefaultState.en-US.tsx"></demo>

### Selection and commit events

<demo src="./__demos__/SelectionEvents.en-US.tsx"></demo>

### Panel trigger

<demo src="./__demos__/OpenTriggerTarget.en-US.tsx"></demo>

## TimeRangePicker {#time-range-picker}

### Basic usage

<demo src="./__demos__/TimeRangePickerExample.en-US.tsx"></demo>

### Range grouping in a standalone panel

Switch layouts while editing the draft. Confirm to save the changed time.

<demo src="./__demos__/TimeRangePickerGrouping.en-US.tsx"></demo>

### Custom format

<demo src="./__demos__/TimeRangePickerFormat.en-US.tsx"></demo>

### 12-hour clock

<demo src="./__demos__/TimeRangePickerTwelveHours.en-US.tsx"></demo>

### Disabled time options

<demo src="./__demos__/TimeRangePickerDisabledParts.en-US.tsx"></demo>

### Custom steps

<demo src="./__demos__/TimeRangePickerStep.en-US.tsx"></demo>

### Skip confirmation

<demo src="./__demos__/TimeRangePickerNoConfirm.en-US.tsx"></demo>

### Show next day

<demo src="./__demos__/TimeRangePickerNextDay.en-US.tsx"></demo>

### Standalone panel confirmation and disabled options

<demo src="./__demos__/TimeRangePanelBehavior.en-US.tsx"></demo>

## Additional examples

### Rejected controlled close

<demo src="./__demos__/RejectedClose.en-US.tsx"></demo>

### Guard an explicit save

Open the delivery window, edit the start time, and confirm. The first attempt leaves the draft open. Confirm again to save it.

<demo src="./__demos__/TimeRangeSaveGuard.en-US.tsx"></demo>

### Automatically labelled time range

<demo src="./__demos__/TimeRangeForm.en-US.tsx"></demo>

### Panel options

<demo src="./__demos__/TimeRangePickerOptions.en-US.tsx"></demo>
