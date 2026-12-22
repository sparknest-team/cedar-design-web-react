Textarea is a basic form control for multiline plain-text editing, suitable for longer content such as comments, feedback, and descriptions.

By default, length is counted in UTF-16 code units (emoji typically count as 2), and default truncation avoids splitting valid surrogate pairs. To count and slice by user-perceived characters (grapheme clusters), provide `wordLength` and `wordSlice` together.

## Basic examples

### Basic usage

Use `value` and `onValueChange` for controlled values; `defaultValue` provides an uncontrolled initial value only.

With `modelModifiers={{ trim: true }}`, `onValueChange` receives trimmed text while `onInput` still exposes the length-normalized input event. An uncontrolled editor retains surrounding whitespace while editing and normalizes its local display on commit. Controlled display always follows the parent value, and `onCommit` denotes a commit on blur or clear.

- Defaults to the `outline` variant with `clearable` disabled.
- `onInput` and `onValueChange` reflect live editing; `onCommit` commits on changed blur or clear. Enter remains a newline.
- `autoSize` lets content determine height, overriding visual effects of `rows` and manual `resize`.
- Form/FormItem own business validation and messages; Textarea supplies event signals and error appearance only.

<demo src="./__demos__/TextareaDemo.en-US.tsx"></demo>

## Appearance and states

### Status

Supports `filled`, `outline`, and `standard` variants across five sizes: `xs`, `sm`, `md`, `lg`, and `xl`.

<demo src="./__demos__/TextareaStatus.en-US.tsx"></demo>

### Appearance Lab

Compare variants and sizes side by side with the same multiline content.

Both counters sit outside the textarea. `--c-textarea-counter-margin-top` controls their top spacing and avoids covering text.

<demo src="./__demos__/TextareaAppearance.en-US.tsx"></demo>

## Content and presentation

### Max Length

Numeric limits truncate while editing; `errorOnly: true` preserves over-limit text and displays the error state. External controlled values are never rewritten back by the component solely for exceeding the limit.

The textarea inherits source `dir`, aligns text to inline start, and places its counter at inline end. Runtime direction changes retain the native editor, focus, and selection; native caret and newline keys keep their meanings.

<demo src="./__demos__/TextareaLengthModes.en-US.tsx"></demo>

`maxLength` accepts a finite nonnegative number or `{ length, errorOnly? }`; `0` means unlimited. Invalid values fall back to no limit. Default slicing counts UTF-16 code units; supply `wordLength` and `wordSlice` together for custom counting and slicing.

### Native Attrs

Forward native attributes such as `name`, `inputMode`, and `aria-describedby` directly. Component-managed value, `disabled`, `readOnly`, `rows`, length limits, core events, and error state take precedence.

IME composition preserves the native text being entered; external controlled updates do not replace it before composition completes. Formatting and controlled acceptance apply after completion, and queued restoration from an earlier input does not overwrite a subsequent edit or composition.

<demo src="./__demos__/ParcelNumbersDemo.en-US.tsx"></demo>

## Customization and slots

### Slots

<demo src="./__demos__/TextareaSlotsDemo.en-US.tsx"></demo>

`renderClearIcon` receives `{ clear, buttonProps }`. Custom interactive elements should preserve an accessible name and keyboard operation.

## Interaction and control

### State Lab

Toggle disabled, read-only, and error feedback with the same content. Error appearance alone does not trigger form validation.

`editMode` resolves from the field, FormItem, or Form in that order of precedence, defaulting to `direct`. In popup editing, confirming saves the draft and canceling keeps the original value.

FormItem validates the candidate first and keeps editing open on failure; `beforeCommit` approval runs after validation succeeds.

`open`, `defaultOpen`, and `onOpenChange` control and report editor visibility; `renderRead(value, text)` customizes reading content. See Form for composed examples.

`--c-field-caret-color` sets the shared caret color (defaulting to `currentColor`); `--c-textarea-caret-color` overrides this component and defaults to `var(--c-field-caret-color)`.

<demo src="./__demos__/TextareaInteractionStates.en-US.tsx"></demo>

### Auto Size

`rows` sets the native visible row count while honoring theme min-height tokens. Cedar allows vertical resizing by default; enabling `autoSize` disables manual resizing and accepts `minRows` and `maxRows` constraints.

When omitted inside Form/FormItem, `size`, `disabled`, `readOnly`, and `status` inherit from the form; explicit field props take precedence.

Auto sizing converts the measured box to the actual CSS box model, counting padding and top/bottom borders once. Explicit `minRows / maxRows` override the theme minimum; excess content scrolls within the row cap. Turning auto size off restores native height and default `resize` behavior.

<demo src="./__demos__/TextareaAutoSizeModes.en-US.tsx"></demo>

### Interaction

Live typing triggers `onInput`, `onValueChange`, and `onChange`; IME composition emits once upon completion; blurring after edits or confirming a draft triggers `onCommit`. Clearing triggers `onClear`, value updates, and `onCommit` once without repeating on a subsequent blur.

<demo src="./__demos__/HandoverNotesDemo.en-US.tsx"></demo>

### Body Contract

Typing notifies `onInput` followed by `onValueChange`; clearing notifies `onClear`, `onInput`, `onValueChange`, and `onCommit` once each. Clearing is blocked while read-only, disabled, or composing. If a controlled owner rejects a proposed edit, native text and caret position are restored.

<demo src="./__demos__/TextareaEventLog.en-US.tsx"></demo>

## Value model and interaction

### Dynamic empty values

Changing `emptyValue` (including its factory) affects the next clear operation. Changing `emptyValues` reinterprets the displayed value without rewriting the controlled model. Direct clear updates immediately; deferred clear remains a draft until confirmation.

<demo src="./__demos__/TextareaEmptyValues.en-US.tsx"></demo>
