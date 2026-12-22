Basic form text input built on native controls with controlled and uncontrolled values, form status inheritance, and group composition.

Default length counting uses UTF-16 code units (most emoji count as 2), and default truncation preserves valid surrogate pairs by dropping an incomplete trailing character. To count and slice by user-perceived characters (grapheme clusters), provide `wordLength` and `wordSlice` together.

## Basic examples

### Control Sizes

Switch across the five `size` options and three field variants to compare heights, clear actions, and single-line selected tags across Input, Button, Select, date/time fields, and other single-line controls. IME composition preserves the active composition text until completion before applying formatting and controlled value rules.

<demo src="../field-decorator/__demos__/ControlSizes.en-US.tsx"></demo>

Basic usage of the text input.

<demo src="./__demos__/basic.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose an axis to compare all of its options side by side with the same content and value across `variant` (`filled`, `outline`, `standard`) and `size` (`xs`, `sm`, `md`, `lg`, `xl`).

<demo src="./__demos__/appearance.en-US.tsx"></demo>

### Form Feedback

Display validation feedback through FormItem `feedback` and `validateStatus`. When an outer FormItem label is present, Input automatically suppresses its internal floating hint to avoid duplicate labels.

<demo src="./__demos__/form-feedback.en-US.tsx"></demo>

### Floating Hint

When `hint` is omitted it inherits from `InputGroup`; the standalone default is `false`, and an outer FormItem label suppresses the floating hint. Explicit `false` uses the native `placeholder`, while explicit `true` remains subject to outer-label suppression.

<demo src="./__demos__/floating-hint.en-US.tsx"></demo>

## Input content and layout

### Word Limit

Set `maxLength` to a finite non-negative number or `{ length, errorOnly? }` (`0` means unlimited) and combine with `showWordLimit` to display the character counter. `errorOnly: true` keeps over-limit text and displays error styling, while standard limits truncate during input.

<demo src="./__demos__/rules.en-US.tsx"></demo>

### Password

Password input supporting visibility toggling via `visibilityToggle` or controlled `visibility` and `onVisibilityChange`.

<demo src="./__demos__/password.en-US.tsx"></demo>

### Prefix

Attach inner leading and trailing content via `prefix` and `suffix`, or customize the accessible clear button with `renderClearIcon`. The input inherits `dir` from its page or local container so affixes, clear controls, and groups follow reading order.

<demo src="./__demos__/prefix-suffix.en-US.tsx"></demo>

### Group

Compose inputs and outer addons with `InputGroup` and `InputGroupLabel`. Associate visible field descriptions using FormItem `htmlFor`, `aria-describedby`, or `aria-label`.

<demo src="./__demos__/group.en-US.tsx"></demo>

### Group State

`InputGroup` forwards `size`, `variant`, `status`, `disabled`, `readOnly`, and `hint` to child controls; explicit child props (including `false`) take precedence, and `InputPassword` as well as clear actions follow the resolved state.

<demo src="./__demos__/group-state.en-US.tsx"></demo>

## Value model and interaction

### Default Value

`value` controls the input alongside `onValueChange`, with parent values (including `""`) taking precedence. `defaultValue` initializes an uncontrolled input only on initial mount; changing `defaultValue` later does not overwrite user edits unless the component remounts. Pass `modelModifiers={{ trim: true }}` to trim surrounding whitespace when proposing model updates.

<demo src="./__demos__/default-value.en-US.tsx"></demo>

### Clear icon and manual deletion

Configure `emptyValue={null}` to emit `null` when cleared. Clicking the clear button sets the model to `null`; restoring the initial value and deleting all characters with Backspace sets the model to `""` without applying `emptyValue` to ordinary typing.

<demo src="./__demos__/empty-value.en-US.tsx"></demo>

### Interaction state comparison

Toggle disabled, read-only, and error states on the same input instance while preserving entered text. Recovery controls remain active outside the specimen, and error appearance alone does not run form validation.

<demo src="./__demos__/state-lab.en-US.tsx"></demo>

### Event Pipeline

Typing notifies `onInput → onValueChange`; clearing notifies `onClear → onInput → onValueChange → onChange` once each, while blurring or pressing Enter commits via `onChange`. Clearing is disabled while read-only, disabled, or composing IME text, and rejected controlled proposals restore the displayed value.

<demo src="./__demos__/events.en-US.tsx"></demo>

### Commit approval

Approve or reject commits asynchronously or synchronously with `beforeCommit({ value, previousValue }, done, { signal })` by returning a `boolean` / `Promise` or calling `done()` / `done(false)`. Pending state manages loading automatically and invalidates cancelled requests.

<demo src="./__demos__/commit-approval.en-US.tsx"></demo>

## Loading and waiting

### Loading

Toggle `loading` and `loadingMode` (`default` spinner or `line` bottom indicator). The input stays editable while `loading` is active; control editability separately with `disabled` or `readOnly`.

<demo src="./__demos__/loading.en-US.tsx"></demo>
