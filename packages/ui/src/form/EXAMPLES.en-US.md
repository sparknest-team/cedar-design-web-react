Collects, validates, and submits field data together with `FormItem`. Labels are rendered by `FormItem`'s `label` prop, while controls provide placeholder text only. Input and selection fields default to the `outline` variant.

## Basic examples

### Basic usage

<demo src="__demos__/FormBasic.en-US.tsx"></demo>

## Form appearance and layout

### Disabled

Disable the entire form with the `disabled` prop.

<demo src="__demos__/FormDisabled.en-US.tsx"></demo>

### Layout

Combine `layout`, `contentAlign`, `direct / click / dblclick` editing, and the independent `readPretty` toggle to compare label, value, and wrapped-text alignment. The notes item overrides the form layout while keeping entered values intact.

<demo src="__demos__/FormLayoutState.en-US.tsx"></demo>

### Decoration

<demo src="__demos__/FormDecoration.en-US.tsx"></demo>

### Extra

Use `extra` for auxiliary hints and `help` for custom guidance; validation errors take precedence when in the `danger` state.

<demo src="__demos__/FormExtra.en-US.tsx"></demo>

### Partial form section

Group only the onsite SOP, safety notice, and key points inside `CSection`, using `CDivider` for subsequent fields. Switching section variants or toggling the title marker preserves entered values.

<demo src="__demos__/FormSection.en-US.tsx"></demo>

### Section header actions

Place actions on the right of the section title. Apply a template or clear the section while leaving the outside skill field unchanged.

<demo src="__demos__/FormSectionActions.en-US.tsx"></demo>

### Label width strategies

Switch between measured, responsive, and fixed label widths with a shared model. Change the longest label or hide the contact field to observe realignment.

<demo src="__demos__/FormLabelWidths.en-US.tsx"></demo>

## Fields and data model

### Nested Data

Demonstrates merged validation, independent item validation, and nested field paths. Set `contentFlex={false}` when arranging controls inside a grid layout.

<demo src="__demos__/FormNestedData.en-US.tsx"></demo>

### Text and numeric fields

Edit single-line text, multiline notes, a quantity, and a six-digit code. The shared model shows each committed value.

<demo src="__demos__/FormFieldText.en-US.tsx"></demo>

### Boolean and choice fields

Switch how the form edits the switch, checkbox, checkbox group, and radio group. Committed values appear in the shared model below.

<demo src="__demos__/FormFieldChoice.en-US.tsx"></demo>

### Select and autocomplete fields

Filter grouped options, select up to three devices, enter a team name, or clear the staff field.

<demo src="__demos__/FormFieldSelection.en-US.tsx"></demo>

### Hierarchical fields

Filter and select regions or tree nodes. Compare the values written by single and multiple selection.

<demo src="__demos__/FormFieldTree.en-US.tsx"></demo>

### Date fields

Compare a date, a date range, a date and time, and a date and time range. Changing the form presentation preserves each field's committed value.

<demo src="__demos__/FormFieldDate.en-US.tsx"></demo>

### Time fields

Edit a time and a time range in the same form. Switch between direct and deferred editing, then confirm to save the hour and minute values.

<demo src="__demos__/FormFieldTime.en-US.tsx"></demo>

### Progress and rating fields

Adjust the progress and rating and see how both committed values update the same model.

<demo src="__demos__/FormFieldRating.en-US.tsx"></demo>

### Attachment field

Add or remove local files, then check their names and statuses after confirming the edit.

<demo src="__demos__/FormFieldUpload.en-US.tsx"></demo>

### Specialized fields

Switch editing presentation across password, input tag, search, color, transfer, mention, and people-select fields in one form.

<demo src="__demos__/FormFieldSpecialized.en-US.tsx"></demo>

## Validation and submission

### Validate

Demonstrates form validation rules and field resets.

<demo src="__demos__/FormValidate.en-US.tsx"></demo>

### Cross-field validation and native submission

<demo src="__demos__/CrossFieldSubmit.en-US.tsx"></demo>

### Clear Trigger

`validateTrigger="clear"` validates only when the control's clear action is triggered; typing does not run validation.

<demo src="__demos__/FormClearTrigger.en-US.tsx"></demo>

### Empty markers and required validation

The API uses `-1` for no selection. Validate the initial value to see a required error, choose a department and validate successfully, then clear to `-1` and validate again.

<demo src="__demos__/FormEmptyValuesValidation.en-US.tsx"></demo>

### Feedback

Enable `feedback` to render validation status icons on supported inputs.

<demo src="__demos__/FormFeedback.en-US.tsx"></demo>

## Field presentation and interaction

### State Lab

Toggle form-level `disabled` and `readOnly` states while observing explicit presentation feedback.

<demo src="__demos__/FormStateLab.en-US.tsx"></demo>

### Field Presentation

Form, FormItem, and fields support `editMode` and `readPretty` inheritance with precedence `Field > FormItem > Form`.

<demo src="__demos__/FormFieldPresentation.en-US.tsx"></demo>

### Reading placeholders and inheritance

The blank fields inherit placeholders from the form, item, or input. Change the form placeholder, then switch in and out of reading mode.

<demo src="__demos__/FormReadingPlaceholders.en-US.tsx"></demo>

### Presentation Status

Explicit `validateStatus` controls the displayed status appearance without altering real validation results.

<demo src="__demos__/FormPresentationStatus.en-US.tsx"></demo>

### Platform Presentation

Desktop fields open their panel in place. Select values to inspect the submitted model.

<demo src="__demos__/FormPlatformPresentation.en-US.tsx"></demo>

### Field Panel Actions

Customize the date-time panel footer buttons with `actions`.

<demo src="__demos__/FormFieldPanelActions.en-US.tsx"></demo>

### Scroll Assign

Demonstrates automatic scrolling to the first invalid field and imperative `scrollToField`.

<demo src="__demos__/FormScrollAssign.en-US.tsx"></demo>

### Confirmation event source

<demo src="__demos__/FormChangeSource.en-US.tsx"></demo>

## Dynamic and async fields

### Dynamic Form

Dynamically add and remove form items from state.

<demo src="__demos__/FormDynamic.en-US.tsx"></demo>

### Async Validate Form

Local async validation accepts only `admin` after a 600ms delay; resetting cancels pending checks.

<demo src="__demos__/FormAsyncValidate.en-US.tsx"></demo>

### Async Fields

Two independent local Promise rules validate username and code, letting you settle results in any order or submit natively.

<demo src="__demos__/FormAsyncFields.en-US.tsx"></demo>

### Presentation State

Switch outcomes or disable, lock, or reset the form while `beforeCommit` is pending to observe whether drafts commit or cancel.

<demo src="__demos__/FormPresentationState.en-US.tsx"></demo>

### Async Race

Start validation with a username other than `admin`, then enter `admin` and start a second check. Return the newest result first, then the oldest; the late error leaves the successful validation visible.

<demo src="__demos__/FormAsyncRace.en-US.tsx"></demo>

### Field Range Boundaries

Disabled dates, months, and years cannot be chosen as endpoints, while valid ranges can span across them.

<demo src="__demos__/FormFieldRangeBoundaries.en-US.tsx"></demo>

### Async submit input ownership

Edit while waiting, then resolve the older validation: submit again to validate the new input.

<demo src="__demos__/FormSubmitInputs.en-US.tsx"></demo>

### Dynamic field identity and reset

The same item tracks a separate reset value for each bound field. While an editor is open, focus a Bind button and press Enter to replace the field and discard its draft.

<demo src="__demos__/FormFieldIdentity.en-US.tsx"></demo>

## Business workflows

### Complete inspection-task workflow

Submit an empty form to see validation. Fill in a task, preview it, then simulate a local save failure and retry. The record appears only after a successful save.

<demo src="__demos__/InspectionTaskWorkflow.en-US.tsx"></demo>

## Additional examples

### Basic overview form

<demo src="__demos__/FormDemo.en-US.tsx"></demo>

### Nested field names and error scrolling

<demo src="__demos__/FieldScroll.en-US.tsx"></demo>

### Multiple controls under one label

Begin with one field and click its label to focus it. Add a telephone field to give the group a shared visible label and each control its own name.

<demo src="__demos__/FormNamedGroup.en-US.tsx"></demo>

### Slider label with portaled help

Click the visible label to focus the slider. Clicking the help text in the separate panel leaves the slider unfocused.

<demo src="__demos__/FormPortalSliderLabel.en-US.tsx"></demo>

### Retry a field validation

<demo src="__demos__/RetryFieldValidation.en-US.tsx"></demo>

### Save drafts and reset initial values

<demo src="__demos__/ResetEditors.en-US.tsx"></demo>

### Field descriptions across Shadow DOM

<demo src="__demos__/ShadowEditorDescription.en-US.tsx"></demo>

### Choice descriptions across Shadow DOM

<demo src="__demos__/ShadowChoiceDescription.en-US.tsx"></demo>

### InputTag search feedback across Shadow DOM

<demo src="__demos__/ShadowInputTagDescription.en-US.tsx"></demo>

### Transfer feedback across Shadow DOM

<demo src="__demos__/ShadowTransferDescription.en-US.tsx"></demo>

### Mention feedback across Shadow DOM

<demo src="__demos__/ShadowMentionDescription.en-US.tsx"></demo>

### Cascader feedback across Shadow DOM

In direct mode, the field carries the validation message. The popup editor also makes the message available to its search input.

<demo src="__demos__/ShadowCascaderDescription.en-US.tsx"></demo>

### TreeSelect feedback across Shadow DOM

The dialog and its search field can read the form message. The tree items keep their individual names.

<demo src="__demos__/ShadowTreeSelectDescription.en-US.tsx"></demo>

### Color feedback across Shadow DOM

<demo src="__demos__/ShadowColorDescription.en-US.tsx"></demo>

### Edit-mode inheritance

Switch the form's presentation. The first field follows it and the second field explicitly uses direct editing. Confirm the first field to update the model.

<demo src="__demos__/FormDeferredInheritance.en-US.tsx"></demo>

### Async rule switching on submission

<demo src="__demos__/AsyncSubmission.en-US.tsx"></demo>

### Validation after revealing a field

<demo src="__demos__/ActivityValidation.en-US.tsx"></demo>
