`TimeRange` is a form time-range field with start and end inputs, a popup trigger, and explicit confirmation. Use [`TimeRangePicker`](#time-range-picker) when embedding a standalone time-range panel without a trigger.

`emptyValue` accepts explicit `null` (or `() => null`). Clearing publishes `null` unchanged, while omitted values preserve the default `undefined` output. Editors render `null` as blank without converting ordinary empty-string input to `null`. In popup editing, clearing updates the draft; confirmation commits it and cancellation preserves the original value.

## Basic examples

### Basic usage

<demo src="./__demos__/TimeRangeExample.en-US.tsx"></demo>

### Range grouping

Choose an endpoint to edit with `endpoint`. With `part`, edit both times side by side. Range values stay `[start, end]`, and LTR/RTL layout changes do not swap endpoints or alter overnight semantics.

<demo src="./__demos__/TimeRangeGrouping.en-US.tsx"></demo>

## Appearance and presentation

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/Appearance.en-US.tsx"></demo>

### Size

Control the field size across the five presets.

<demo src="./__demos__/TimeRangeSizes.en-US.tsx"></demo>

### Field Appearance

The time range field manages `value`, `open`, `disabled`, `readOnly`, formatting, bounds, and visibility updates at the top level. Use `variant`, `hint`, `status`, and `separator` for field presentation, and reserve `timeRangePickerProps` and `popupProps` for panel and popup presentation options.

<demo src="./__demos__/FieldAppearance.en-US.tsx"></demo>

### Range formats and 12-hour clocks

Compare minute, second, literal-text, and 12-hour range displays. Without `format`, the default is `'HH:mm:ss'`, or `'hh:mm:ss a'` when `use12Hours` is enabled. Wrap literal text in square brackets such as `[Time] HH:mm`.

<demo src="./__demos__/TimeRangeFormats.en-US.tsx"></demo>

### Placeholder

<demo src="./__demos__/TimeRangePlaceholders.en-US.tsx"></demo>

### Show Next Day

When the end time is earlier than the start time, `showNextDay` displays a next-day badge on the end side and allows confirmation without swapping endpoints.

<demo src="./__demos__/OvernightRange.en-US.tsx"></demo>

## Value model and selection rules

### Format Model

`Date` objects and millisecond timestamps display in local time, while confirmed selections always return formatted string arrays matching `format`.

<demo src="./__demos__/FormatModel.en-US.tsx"></demo>

### Step

Configure independent hour, minute, and second increments with `step`. Enabling `use12Hours` changes the panel display while explicit `format="HH:mm:ss"` preserves the 24-hour committed model.

<demo src="./__demos__/TimeRangeSteps.en-US.tsx"></demo>

### Bounds

`min` and `max` use 24-hour `'HH:mm'` or `'HH:mm:ss'` inclusive clock bounds. Tightening bounds preserves an already committed value while preventing out-of-range drafts from confirming.

<demo src="./__demos__/TimeBounds.en-US.tsx"></demo>

## Input and state control

### Interaction state comparison

Toggle `disabled` and `readOnly` on the same specimen to compare editability and interaction feedback. Use `editMode` (`'direct' | 'click' | 'dblclick'`), `readPretty`, and `beforeCommit` for deferred editing and reading presentation.

<demo src="./__demos__/TimeRangeStateLab.en-US.tsx"></demo>

### Text Entry

`inputEditable` defaults to `true`. Press Enter or leave the field to commit, or Escape to revert; moving focus between the start and end inputs preserves the draft.

<demo src="./__demos__/TimeRangeTextEntry.en-US.tsx"></demo>

### Default State

Use `defaultValue` for uncontrolled initialization, or pass `value` and `open` with `onValueChange` and `onOpenChange` for controlled state.

<demo src="./__demos__/TimeRangeDefaultState.en-US.tsx"></demo>

### Selection Events

`onSelect(value, dates)` reports draft changes, while `onValueChange` and `onChange(value, dates)` report committed updates. External `value` replacement resets the draft without firing `onSelect` or `onChange`.

<demo src="./__demos__/SelectionEvents.en-US.tsx"></demo>

### Copying and editing

With `openTriggerTarget="icon"`, use the input area to edit or copy text and click the suffix button to open the panel. Existing text remains copyable when `inputEditable` is disabled.

<demo src="./__demos__/OpenTriggerTarget.en-US.tsx"></demo>

## TimeRangePicker {#time-range-picker}

### Basic examples

#### Basic usage

Preview configuration: `defaultValue={['09:00:00', '18:00:00']}`.

<demo src="./__demos__/TimeRangePickerExample.en-US.tsx"></demo>

### Range grouping

Choose an endpoint to edit with `endpoint`. With `part`, edit both times side by side.

<demo src="./__demos__/TimeRangePickerGrouping.en-US.tsx"></demo>

### Format and presentation

#### Format

Configure `format` to control displayed columns and output strings.

<demo src="./__demos__/TimeRangePickerFormat.en-US.tsx"></demo>

#### Use12Hours

Enable `use12Hours` with a 12-hour `format` such as `'hh:mm:ss A'`.

<demo src="./__demos__/TimeRangePickerTwelveHours.en-US.tsx"></demo>

### Selection rules and interaction

#### Disabled Parts

Disable specific hours, minutes, and seconds with `disabledHours`, `disabledMinutes`, and `disabledSeconds`.

<demo src="./__demos__/TimeRangePickerDisabledParts.en-US.tsx"></demo>

#### Step

Configure `step` to set the allowed hour, minute, and second increments.

<demo src="./__demos__/TimeRangePickerStep.en-US.tsx"></demo>

#### No Confirm

Enable `disableConfirm` to commit valid selections immediately without a confirmation button.

<demo src="./__demos__/TimeRangePickerNoConfirm.en-US.tsx"></demo>

#### Show Next Day

Enable `showNextDay` to allow overnight ranges where the end time falls on the following day.

<demo src="./__demos__/TimeRangePickerNextDay.en-US.tsx"></demo>

#### Panel Behavior

Standalone panels commit on confirmation by default, or immediately when `disableConfirm` is enabled. Use `hideDisabledOptions` to hide disabled choices and `renderExtra` for custom footer notes.

<demo src="./__demos__/TimeRangePanelBehavior.en-US.tsx"></demo>
