Select one date. Use `format` for the input text and `valueFormat` for the submitted value.

## Basic examples

### Date

Use the arrow keys to navigate dates and Escape to close a popup.

<demo src="./__demos__/DateExample.en-US.tsx"></demo>

### Date Time

<demo src="./__demos__/DateShowTime.en-US.tsx"></demo>

### Formatted Value

Save the same date as a string, `Date` object or timestamp and compare the bound values.

<demo src="./__demos__/DateModelFormats.en-US.tsx"></demo>

### Month

<demo src="./__demos__/DateMonth.en-US.tsx"></demo>

### Year

<demo src="./__demos__/DateYear.en-US.tsx"></demo>

### Quarter

<demo src="./__demos__/DateQuarter.en-US.tsx"></demo>

### Week

<demo src="./__demos__/DateWeek.en-US.tsx"></demo>

## Appearance and date presentation

### Appearance configuration comparison

<demo src="./__demos__/DateAppearance.en-US.tsx"></demo>

### Control Sizes

<demo src="../field-decorator/__demos__/ControlSizes.en-US.tsx"></demo>

### Type Overview

<demo src="./__demos__/DateTypes.en-US.tsx"></demo>

### Locale Isolation

The display follows the interface language. Month names in `valueFormat` use English so a locale change preserves saved values.

<demo src="./__demos__/DateLocaleIsolation.en-US.tsx"></demo>

## Value model and text input

### String Values

Include the year in `valueFormat` when the input shows only month and day but the saved dates can span years.

<demo src="./__demos__/DateStringValues.en-US.tsx"></demo>

### Period Text

<demo src="./__demos__/DatePeriodText.en-US.tsx"></demo>

### Text Entry

<demo src="./__demos__/DateTextEntry.en-US.tsx"></demo>

## Interaction and field configuration

### Interaction state comparison

<demo src="./__demos__/DateStateLab.en-US.tsx"></demo>

### Rejected Close

<demo src="./__demos__/RejectedClose.en-US.tsx"></demo>

### Field Panel Tools

<demo src="./__demos__/DateFieldTools.en-US.tsx"></demo>

### Field Protocol

<demo src="./__demos__/DateFieldProtocol.en-US.tsx"></demo>

### Entry Boundary

Panel selections update a draft. When confirmation is required, cancelling keeps the original value.

<demo src="./__demos__/DateSelectionLimits.en-US.tsx"></demo>

### Passthrough Options

<demo src="./__demos__/PopupPlacement.en-US.tsx"></demo>

### Copying and editing

Use `icon` to select and copy text in the input. Open the panel with the icon or keyboard.

<demo src="./__demos__/OpenTriggerTarget.en-US.tsx"></demo>

## DatePicker {#date-picker}

### Basic examples

#### Basic usage

<demo src="./__demos__/DatePickerExample.en-US.tsx"></demo>

### Date views and presentation

#### Mode

<demo src="./__demos__/DatePickerModes.en-US.tsx"></demo>

#### Month Labels

<demo src="./__demos__/DatePickerMonthLabels.en-US.tsx"></demo>

#### Responsive Panels

<demo src="./__demos__/ResponsiveDatePanels.en-US.tsx"></demo>

### Time and selection rules

#### Show Time

<demo src="./__demos__/DatePickerShowTime.en-US.tsx"></demo>

#### Disabled Parts

<demo src="./__demos__/DatePickerDisabledParts.en-US.tsx"></demo>

#### Current Range

<demo src="./__demos__/DateCurrentRange.en-US.tsx"></demo>

#### Time Presentation

<demo src="./__demos__/DatePickerTimePresentation.en-US.tsx"></demo>

### Shortcuts and customization

#### Short Cuts

<demo src="./__demos__/DatePickerShortcuts.en-US.tsx"></demo>

#### Footer

<demo src="./__demos__/DatePickerFooter.en-US.tsx"></demo>

#### Panel Tools

Navigating changes the visible month. Selecting a shortcut changes the selection.

<demo src="./__demos__/DatePanelTools.en-US.tsx"></demo>
