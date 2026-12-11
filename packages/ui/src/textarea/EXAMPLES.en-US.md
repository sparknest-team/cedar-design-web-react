## Basic examples

### Basic editing and form submission

Read the multiline note from native FormData on submit.

<demo src="./__demos__/TextareaDemo.en-US.tsx"></demo>

## Appearance and states

### Field states

Compare editable, read-only, disabled, and error states with the same content.

<demo src="./__demos__/TextareaStatus.en-US.tsx"></demo>

### Appearance comparison

Compare outlined and filled fields at different sizes.

<demo src="./__demos__/TextareaAppearance.en-US.tsx"></demo>

## Content and presentation

### Length limits and reading direction

Switch between truncation and warning-only behavior. Custom counting and slicing preserve Unicode code points.

<demo src="./__demos__/TextareaLengthModes.en-US.tsx"></demo>

### Native selection and controlled input

Enter letters in the middle of a line. Filtering removes them and restores the caret. Enter inserts a line break.

<demo src="./__demos__/ParcelNumbersDemo.en-US.tsx"></demo>

## Customization and slots

### Prefix, suffix, and clear button

Customize the clear button with the public render props and focus the textarea from the suffix.

<demo src="./__demos__/TextareaSlotsDemo.en-US.tsx"></demo>

## Interaction and control

### Interaction states

Toggle read-only, disabled, and error presentation.

<demo src="./__demos__/TextareaInteractionStates.en-US.tsx"></demo>

### Auto size

Compare the two box models with three- and six-row caps.

<demo src="./__demos__/TextareaAutoSizeModes.en-US.tsx"></demo>

### Multiline drafts and confirmation

Select the text from an external button, then edit, confirm, or cancel.

<demo src="./__demos__/HandoverNotesDemo.en-US.tsx"></demo>

### Input and commit events

Compare events while typing, clearing, and leaving the field.

<demo src="./__demos__/TextareaEventLog.en-US.tsx"></demo>

## Value model and interaction

### Dynamic empty values

Changing the factory affects the next clear. Changing the set of empty values only changes the display.

<demo src="./__demos__/TextareaEmptyValues.en-US.tsx"></demo>
