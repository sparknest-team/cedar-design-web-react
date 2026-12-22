Toggle a standalone boolean or array membership value with `checked` / `onValueChange`, or select multiple options from a `Checkbox.Group` with `value` / `onValueChange`. `defaultChecked` and `defaultValue` initialize uncontrolled state only without writing back to parent state.

Checkbox labels and groups follow source `dir` without reversing value arrays. Space keeps its toggle meaning; `disabled` and `readOnly` behavior remains effective, and changing direction does not select or clear options.

## Basic examples

### Basic usage

Basic checkbox usage with a standalone option value.

<demo src="./__demos__/CheckboxDemo.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/Appearance.en-US.tsx"></demo>

## Groups and layout

### Option declaration comparison

Compare child-component declarations with `options` data. Both use a group model; field mapping and asynchronous data are separate.

<demo src="./__demos__/GroupDeclarations.en-US.tsx"></demo>

### Grid

Arrange `Checkbox` items inside `Checkbox.Group` with `Grid` for multi-column layouts while keeping disabled items non-interactive.

<demo src="./__demos__/GridLayout.en-US.tsx"></demo>

### Group State

Compare uncontrolled `defaultValue`, controlled `value` + `onValueChange` with `readOnly`, and controlled mode when the parent rejects proposed updates.

<demo src="./__demos__/GroupState.en-US.tsx"></demo>

## Options and value model

### Control Value

Compare standalone boolean and array models, `readOnly` and `disabled` behavior, and imperative `toggle` / `focus` / `blur` methods.

<demo src="./__demos__/ControlValue.en-US.tsx"></demo>

### Option Data

Map custom option fields via `fieldNames` and customize option labels via `renderLabel` or option-level render functions.

<demo src="./__demos__/OptionData.en-US.tsx"></demo>

### Controlled Mode

Control the checked state via `checked` and `onValueChange`, or initialize uncontrolled state with `defaultChecked`.

<demo src="./__demos__/ValueBinding.en-US.tsx"></demo>

## Selection and bulk actions

### Max Checked

Limit the maximum number of selected items with `max`.

<demo src="./__demos__/MaxChecked.en-US.tsx"></demo>

### Checked All Indeterminate

Display a mixed selection state on a master checkbox using `indeterminate`.

<demo src="./__demos__/Indeterminate.en-US.tsx"></demo>

### Group Methods

Use group instance methods `checkAll()` and `inverseAll()` while respecting `max`, disabled items, read-only items, and current DOM order.

<demo src="./__demos__/GroupMethods.en-US.tsx"></demo>

### Interaction state comparison

Toggle `disabled`, `readOnly`, and `status="danger"`, interact with the checkbox, and restore editing using controls outside the specimen. Error appearance alone does not run validation.

Set `editMode` on the field, `FormItem`, or `Form` in that order of precedence (default `'direct'`). In deferred popup editing, confirm commits the draft and cancel preserves the original value; `beforeCommit` guards saving, and `open` / `defaultOpen` / `onOpenChange` control editor visibility. `renderRead` customizes read-pretty presentation, and `emptyValue` accepts explicit `null` (or `() => null`).

The `options` prop accepts an array or `(query, { signal }) => array/Promise`, handling loading, cancellation, stale-result isolation, and `onLoadError`. Public `focus` / `blur` methods work from initial mount, and `Checkbox.Group` `checkAll` / `inverseAll` mutate values only through an active editor.

<demo src="./__demos__/InteractionStates.en-US.tsx"></demo>

## Control and slot customization

### Native Control

Focus with Tab and toggle with Space or Enter; `readOnly` remains focusable while `disabled` prevents interaction and focus. Supply `aria-label` when no visible label is rendered, and use `name` for native form association.

<demo src="./__demos__/NativeControls.en-US.tsx"></demo>

### Checked Custom

Customize the complete checkbox presentation with `renderCheckbox` to build tag or card checkboxes.

<demo src="./__demos__/TagAndCard.en-US.tsx"></demo>

### Custom Control

Customize icon dimensions (`iconSize`), instance colors (`checkedColor`, `uncheckedColor`), `checkedIcon` / `uncheckedIcon`, or group-level `renderCheckbox` while keeping the same value model and keyboard accessibility.

<demo src="./__demos__/CustomIcons.en-US.tsx"></demo>

## Async options

### Async Options

Load and remove options asynchronously while preserving existing selections, `max` capacity accounting, and keyboard focus without firing spurious change callbacks.

<demo src="./__demos__/AsyncSelection.en-US.tsx"></demo>
