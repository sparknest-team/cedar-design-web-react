Collects, validates, and submits field data together with `FormItem`. Labels are rendered by `FormItem`'s `label` prop, while controls provide placeholder text only. Input and selection fields default to the `outline` variant.

## Basic examples

### Basic usage

<demo src="./__demos__/FormBasic.en-US.tsx"></demo>

## Form appearance and layout

### Disabled

Disable the entire form with the `disabled` prop.

<demo src="./__demos__/FormDisabled.en-US.tsx"></demo>

### Layout

Combine `layout`, `contentAlign`, `direct / click / dblclick` editing, and the independent `readPretty` toggle to compare label, value, and wrapped-text alignment. The notes item overrides the form layout while keeping entered values intact.

<demo src="./__demos__/FormLayoutState.en-US.tsx"></demo>

### Decoration

<demo src="./__demos__/FormDecoration.en-US.tsx"></demo>

### Extra

Use `extra` for auxiliary hints and `help` for custom guidance; validation errors take precedence when in the `danger` state.

<demo src="./__demos__/FormExtra.en-US.tsx"></demo>

### Partial form section

Group only the onsite SOP, safety notice, and key points inside `CSection`, using `CDivider` for subsequent fields. Switching section variants or toggling the title marker preserves entered values.

<demo src="./__demos__/FormSection.en-US.tsx"></demo>

### Section header actions

Place actions on the right of the section title via `extra`. Apply a template or clear the section while leaving the outside skill field unchanged.

<demo src="./__demos__/FormSectionActions.en-US.tsx"></demo>

### Label width strategies

Switch between measured, responsive, and fixed label widths with a shared model. Change the longest label or hide the contact field to observe realignment.

<demo src="./__demos__/FormLabelWidths.en-US.tsx"></demo>

## Fields and data model

### Nested Data

Demonstrates merged validation, independent item validation, and nested field paths. Set `contentFlex={false}` when arranging controls inside a grid layout.

<demo src="./__demos__/FormNestedData.en-US.tsx"></demo>

### Grid layout

Demonstrates grid-based form item layout. Pass a unit-bearing string to `labelColFlex` to set a fixed label width, or pass a number to specify the `CCol` flex ratio.

### Field Components

<demo src="./__demos__/FormFieldText.en-US.tsx"></demo>

### Field Choice

<demo src="./__demos__/FormFieldChoice.en-US.tsx"></demo>

### Field Selection

<demo src="./__demos__/FormFieldSelection.en-US.tsx"></demo>

### Field Tree

<demo src="./__demos__/FormFieldTree.en-US.tsx"></demo>

### Field Date

<demo src="./__demos__/FormFieldDate.en-US.tsx"></demo>

### Field Time

<demo src="./__demos__/FormFieldTime.en-US.tsx"></demo>

### Field Rating

<demo src="./__demos__/FormFieldRating.en-US.tsx"></demo>

### Field Upload

<demo src="./__demos__/FormFieldUpload.en-US.tsx"></demo>

### Field Specialized

<demo src="./__demos__/FormFieldSpecialized.en-US.tsx"></demo>

## Validation and submission

### Validate

Demonstrates form validation rules and field resets.

<demo src="./__demos__/FormValidate.en-US.tsx"></demo>

### Cross Field

Pausing cross-field validation holds the confirmation rule until manually resolved; otherwise it compares immediately against the current source code. Native reset clears the model, feedback, and submitted snapshot while retaining submission history.

<demo src="./__demos__/CrossFieldSubmit.en-US.tsx"></demo>

### Clear Trigger

`validateTrigger="clear"` validates only when the control's clear action is triggered; typing does not run validation.

<demo src="./__demos__/FormClearTrigger.en-US.tsx"></demo>

### Empty markers and required validation

The API uses `-1` for no selection. Validate the initial value to see a required error, choose a department and validate successfully, then clear to `-1` and validate again.

<demo src="./__demos__/FormEmptyValuesValidation.en-US.tsx"></demo>

### Feedback

Enable `feedback` to render validation status icons on supported inputs.

<demo src="./__demos__/FormFeedback.en-US.tsx"></demo>

## Field presentation and interaction

### State Lab

Toggle form-level `disabled` and `readOnly` states while observing explicit presentation feedback.

<demo src="./__demos__/FormStateLab.en-US.tsx"></demo>

### Field Presentation

Form, FormItem, and fields support `editMode` and `readPretty` inheritance with precedence `Field > FormItem > Form`.

<demo src="./__demos__/FormFieldPresentation.en-US.tsx"></demo>

### In-place editing commit and switching

`click` and `dblclick` share transaction behavior: clicking outside, tabbing away, or switching fields attempts to save first and closes on success; validation failures or `beforeCommit` rejections keep the draft and error open while preventing other fields from opening. Only one in-place editor opens per document across forms and standalone fields. Portal option, date, and time panels belong to the field interior, so selecting values inside them updates the draft without triggering an outside save.

When an inner panel is open, Enter selects the active item and Escape closes only the topmost panel while preserving the draft; once panels are closed, Enter commits and Escape cancels back to the saved value. Multi-line text preserves Enter for line breaks and commits on Ctrl/Cmd+Enter, ignoring IME composition Enter. Pending async commits block duplicate confirms, cancellation, and field switches; resetting aborts pending saves so late responses do not write back.

### Reading placeholders and inheritance

Initially in reading mode, Name inherits Form's default `"-"`, Code uses the FormItem override, Nickname uses the field override, and Quantity remains `0`. Changing Form text only affects inheriting fields, and toggling reading or editing does not rewrite the model.

<demo src="./__demos__/FormReadingPlaceholders.en-US.tsx"></demo>

### Presentation Status

Explicit `validateStatus` controls the displayed status appearance without altering real validation results.

<demo src="./__demos__/FormPresentationStatus.en-US.tsx"></demo>

### Platform Presentation

Desktop fields open their panel in place. Select values to inspect the submitted model.

<demo src="./__demos__/FormPlatformPresentation.en-US.tsx"></demo>

### Field Panel Actions

Customize the date-time panel footer buttons with `actions`.

<demo src="./__demos__/FormFieldPanelActions.en-US.tsx"></demo>

### Scroll Assign

Demonstrates automatic scrolling to the first invalid field and imperative `scrollToField`.

<demo src="./__demos__/FormScrollAssign.en-US.tsx"></demo>

### Confirmation event source

<demo src="./__demos__/FormChangeSource.en-US.tsx"></demo>

## Dynamic and async fields

### Dynamic Form

Dynamically add and remove form items from state.

<demo src="./__demos__/FormDynamic.en-US.tsx"></demo>

### Async Validate Form

Local async validation accepts only `admin` after a 600ms delay; resetting cancels pending checks.

<demo src="./__demos__/FormAsyncValidate.en-US.tsx"></demo>

### Async Fields

Two independent local Promise rules validate username and code, letting you settle results in any order or submit natively.

<demo src="./__demos__/FormAsyncFields.en-US.tsx"></demo>

### Presentation State

Switch outcomes or disable, lock, or reset the form while `beforeCommit` is pending to observe whether drafts commit or cancel.

<demo src="./__demos__/FormPresentationState.en-US.tsx"></demo>

### Async Race

Start validation with a username other than `admin`, then enter `admin` and start a second check. Return the newest result first, then the oldest; the late error leaves the successful validation visible.

<demo src="./__demos__/FormAsyncRace.en-US.tsx"></demo>

### Field Range Boundaries

Disabled dates (`2027-01-01`), months (`2026-12`), and years (`2100`) cannot be chosen as endpoints, while valid ranges can span across them.

<demo src="./__demos__/FormFieldRangeBoundaries.en-US.tsx"></demo>

### Async submit input ownership

Edit while waiting, then resolve the older validation: submit again to validate the new input.

<demo src="./__demos__/FormSubmitInputs.en-US.tsx"></demo>

### Dynamic field identity and reset

A reused `FormItem` unregisters the previous field and registers the new nonempty field, retaining each field path's first available initial value for reset.

<demo src="./__demos__/FormFieldIdentity.en-US.tsx"></demo>

### Five density levels and item spacing

`xs` / `sm` / `md` / `lg` / `xl` select geometry through size classes. All sizes default to 16px item spacing while control height and label font size follow `size`. Item bottom spacing and reserved validation-message height share `size-*-item-margin-bottom`; `inline` layout uses `inline-item-margin-bottom`, and error or help messages do not add extra bottom spacing.

| Variable | Default |
| --- | --- |
| `--c-form-size-xl-height` | `var(--c-size-xl)` |
| `--c-form-size-xl-label-font-size` | `var(--c-sys-font-size-lg)` |
| `--c-form-size-xl-item-margin-bottom` | `var(--c-spacing-7)` |

### edit-mode inheritance

Form supports `direct / click / dblclick` via `editMode`. When unset, each field retains its own default; FormItem and fields inherit explicitly configured ancestor values, and an explicit field value takes precedence. `readPretty` is an independent boolean alongside `readOnly` and `disabled`, inheriting with precedence `Field > FormItem > Form` (`false` by default, and an explicit `false` overrides a parent). Reading mode renders no editor. Submitting the form fails while a confirmation editor remains unfinished, preserving its draft; reset cancels active editing.

## Business workflows

### Task Workflow

Submit an empty form to see validation. Fill in a task, preview it, then simulate a local save failure and retry. Returning to edit preserves the last submitted record.

<demo src="./__demos__/InspectionTaskWorkflow.en-US.tsx"></demo>
