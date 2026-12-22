InputNumber edits and commits numeric values with bounds, precision, and formatting.

- `value !== undefined` enables controlled mode alongside `onValueChange`; `defaultValue` initializes uncontrolled state only on mount. Editing drafts may temporarily differ from the committed value and revert if the parent rejects a commit, while external value updates do not emit user events or trigger validation.
- Proposals default to Enter or blur; `modelEvent="input"` proposes updates as complete numbers are typed while `onChange` still denotes a commit, without duplicate commits when blurring after Enter.
- Approved clearing notifies `onClear → onInput → onValueChange → onChange`. The default clear output is `undefined`, while an explicit `emptyValue` can emit `null` or another numeric sentinel.
- Intermediate drafts such as `-`, `.`, and `1.` remain editable while typing; committing `1.` yields `1`, standalone signs restore the previous value, and invalid text, `NaN`, or `Infinity` never overwrite the model.
- Bounds take precedence over precision: rounded values remain clamped within `min` / `max` using an isolated Decimal configuration while keeping JavaScript `number` values.
- `disabled`, `readOnly`, `size`, `variant`, and `hint` inherit from `InputGroup`, `FormItem`, and `Form` with explicit `false` overrides; an outer FormItem label suppresses duplicate floating hints.
- Mouse and touch interactions support press-and-hold stepping; `mode="button"` provides larger touch targets, with `ArrowUp` / `ArrowDown` stepping and `Enter` commits.

## Basic examples

### Basic usage

Basic controlled numeric input, stepping controls, and common states.

<demo src="./__demos__/InputNumberDemo.en-US.tsx"></demo>

## Appearance and layout

### Appearance Lab

Compare `variant` and `size` combinations with identical numeric content for quantities and quotas.

<demo src="./__demos__/NumberAppearance.en-US.tsx"></demo>

### Control Sizes

Compare InputNumber across the five `size` options and three field variants alongside Input, Button, Select, and date/time controls.

<demo src="../field-decorator/__demos__/ControlSizes.en-US.tsx"></demo>

### Field Modes

Switch `mode` between `embed`, `button`, and `input` layouts. Step buttons follow the inherited `dir` reading order while `ArrowUp` always increments and `ArrowDown` always decrements.

<demo src="./__demos__/Layouts.en-US.tsx"></demo>

### Field Options

Preview the five sizes combined with field appearance options.

<demo src="./__demos__/FieldOptions.en-US.tsx"></demo>

## Numeric input and formatting

### Quantity Controls

`disableInput` blocks typing and clearing while keeping step buttons and arrow keys active. `disableIncrement` / `disableDecrement` disable individual directions, `incrementButton` / `decrementButton` control button visibility (hidden directions also ignore keyboard stepping), and `press={false}` disables press-and-hold repeat. `onStep(value, direction, event)` fires only when an allowed step changes the value, and `beforeCommit` guards commits, steps, and clear actions asynchronously.

<demo src="./__demos__/QuantityControls.en-US.tsx"></demo>

### Format Slots

Format displayed text without altering the numeric model using `formatter` and `parser`, combined with `prepend`, `append`, `prefix`, `suffix`, `plus`, `minus`, and `renderClearIcon`.

<demo src="./__demos__/FormattedQuantity.en-US.tsx"></demo>

### Number Boundaries

Small decimal steps, precision rounding, and `min` / `max` boundary clamping.

<demo src="./__demos__/NumberBoundaries.en-US.tsx"></demo>

### Empty markers and valid zero

Configure `emptyValues` and `emptyValue` together when an API uses `-1` for missing data. The field starts blank while the model remains `-1`; setting `0` displays a valid zero, and clearing returns `-1`.

<demo src="./__demos__/EmptyMarkers.en-US.tsx"></demo>

## Interaction and forms

### State Lab

Toggle disabled, read-only, and error appearance on the same instance to compare editability and feedback; error styling alone does not run validation.

<demo src="./__demos__/NumberStates.en-US.tsx"></demo>

### Controlled Events

Compare event ordering and rollback behavior when a parent accepts updates versus holding a fixed controlled value.

<demo src="./__demos__/ControlledEvents.en-US.tsx"></demo>

### Form Inheritance

Inherit and override `disabled`, `readOnly`, `size`, and validation status inside `Form` and `FormItem`.

<demo src="./__demos__/FormInheritance.en-US.tsx"></demo>
