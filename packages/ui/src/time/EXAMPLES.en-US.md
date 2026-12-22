`Time` is a time field with an input and popup; `TimePicker` is an embedded panel without a trigger. This page demonstrates both with shared values and rules: use the field in forms and the panel in custom layouts. Range selection uses [`TimeRange`](/en/components/time-range/).

`emptyValue` accepts explicit `null` (or `() => null`). Clearing publishes `null` unchanged, while omitted values preserve the default `undefined` output. Editors render `null` as blank without converting ordinary empty-string input to `null`. In popup editing, clearing updates the draft; confirmation commits it and cancellation preserves the original value.

The field chapters compare shared formats, steps, and bounds, while the [`TimePicker`](#time-picker) chapter focuses on standalone panel selection and confirmation. Input, clearing, and popup controls belong to `Time`; the standalone panel manages its own draft.

## Basic examples

### Basic usage

<demo src="./__demos__/TimeExample.en-US.tsx"></demo>

## Appearance and presentation

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/Appearance.en-US.tsx"></demo>

### Size

Control the field height across the five standard sizes with `size`.

<demo src="./__demos__/TimeSizes.en-US.tsx"></demo>

### Control Sizes

Compare single-line form controls across the five `size` values and three field `variant` styles.

<demo src="../field-decorator/__demos__/ControlSizes.en-US.tsx"></demo>

### Field Appearance

Use `hint` for a floating placeholder hint and `status` for semantic status feedback on the `outline` field.

<demo src="./__demos__/FieldAppearance.en-US.tsx"></demo>

### Time formats and 12-hour clocks

Compare minute, second, bracketed literal text, and 12-hour displays, distinguishing midnight (`12 AM`) from noon (`12 PM`). Without `format`, the default is `HH:mm:ss`, or `hh:mm:ss a` when `use12Hours` is enabled.

<demo src="./__demos__/TimeFormatComparison.en-US.tsx"></demo>

## Value model and selection rules

### Format Model

Strings are parsed strictly with `format`, while `Date` objects and millisecond timestamps display in local time. Committing a selection always outputs a formatted string.

<demo src="./__demos__/FormatModel.en-US.tsx"></demo>

### Step

Steps are anchored to midnight in 24-hour time while `use12Hours` only changes presentation. Confirmation validates against the current rules without rewriting an already committed value.

<demo src="./__demos__/DynamicTimeSteps.en-US.tsx"></demo>

### No Confirm

Enable `disableConfirm` to commit a valid selection immediately and request closing the popup.

<demo src="./__demos__/TimeNoConfirm.en-US.tsx"></demo>

### Bounds

`min` and `max` accept inclusive 24-hour clock times in `HH:mm` or `HH:mm:ss`. Tightening bounds keeps the existing model value while blocking out-of-range confirmations.

<demo src="./__demos__/TimeBounds.en-US.tsx"></demo>

## Input and state control

### Interaction state comparison

Toggle `disabled` and `readOnly` on the same field instance to compare editability and interaction behavior.

<demo src="./__demos__/TimeStateLab.en-US.tsx"></demo>

### Text Entry

`inputEditable` defaults to `true`. Press Enter or blur to commit, or press Esc to revert; typed text follows the same format, step, and bound rules as the panel.

<demo src="./__demos__/TimeTextEntry.en-US.tsx"></demo>

### Default State

Use `defaultValue` for an uncontrolled initial time, or pass `value` and `open` with `onValueChange` and `onOpenChange` for controlled state.

<demo src="./__demos__/TimeFieldDefaultState.en-US.tsx"></demo>

### Selection Events

`onSelect` reports draft selections and `onChange` reports committed updates. Replacing `value` externally resets the draft and refreshes the display without firing `onSelect` or `onChange`.

<demo src="./__demos__/SelectionEvents.en-US.tsx"></demo>

### Multiple Fields

Opening another field closes the previous popup and discards its unconfirmed draft; clearing only affects the active field.

<demo src="./__demos__/MultipleTimeFields.en-US.tsx"></demo>

### Copying and editing

With `openTriggerTarget="icon"`, use the input area to edit or copy text and click the suffix icon button to open the panel.

<demo src="./__demos__/OpenTriggerTarget.en-US.tsx"></demo>

## TimePicker {#time-picker}

### Basic examples

#### Basic usage

Renders an embedded time selection panel with `defaultValue="09:09:06"`.

<demo src="./__demos__/TimePickerBasic.en-US.tsx"></demo>

### Format and presentation

#### Format

Control the visible columns and formatted output with `format`.

<demo src="./__demos__/TimePickerFormat.en-US.tsx"></demo>

#### Use12Hours

Enable `use12Hours` to display 12-hour columns with an AM/PM column.

<demo src="./__demos__/TimePickerTwelveHours.en-US.tsx"></demo>

### Selection rules and interaction

#### Disabled Parts

`disabledHours`, `disabledMinutes`, and `disabledSeconds` always receive 24-hour clock values (`0–23`), even when `use12Hours` is enabled.

<demo src="./__demos__/TimePickerDisabledParts.en-US.tsx"></demo>

#### Step

Configure independent hour, minute, and second increments with `step`.

<demo src="./__demos__/TimePickerStep.en-US.tsx"></demo>

#### No Confirm

Enable `disableConfirm` on the standalone panel to commit valid selections immediately.

<demo src="./__demos__/TimePickerNoConfirm.en-US.tsx"></demo>

#### Panel Behavior

Standalone panels commit on confirmation by default. Use `hideDisabledOptions` to hide unavailable options, `renderExtra` for extra footer content, and controlled `value` updates to overwrite unsubmitted drafts.

<demo src="./__demos__/TimePanelDemo.en-US.tsx"></demo>
