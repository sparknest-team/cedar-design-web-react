Select one option from a mutually exclusive set.

Group examples cover controlled parent acceptance or rejection, read-only state, and async option rendering; removing options does not clear the business value. Outer `Space` stacks use `direction="column"`, distinct from the group's own `orientation="vertical"`.

## Basic examples

### Basic usage

Basic usage of standalone radio controls, including disabled states.

<demo src="./__demos__/RadioDemo.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/Appearance.en-US.tsx"></demo>

## Groups and layout

### Radio group declarations

Compare child `<Radio>` declarations and the `options` prop, then select items to inspect the group value.

<demo src="./__demos__/GroupDeclarations.en-US.tsx"></demo>

### Group Direction

Radio groups inherit source `dir`. Horizontal arrow keys follow visible direction in RTL and skip disabled options; vertical keys and Home/End keep logical order. Default and segmented variants retain one Tab stop, and changing orientation does not alter the selected value.

Set `orientation="vertical"` to arrange radio options vertically.

<demo src="./__demos__/VerticalLayout.en-US.tsx"></demo>

### Segment Variants

Specify `variant="enclosed"`, `variant="capsule"`, or `variant="outline"` to render segmented or button-style radio groups.

<demo src="./__demos__/ButtonGroup.en-US.tsx"></demo>

### Grid Layout

Combine `Radio.Group` and `Radio` items with `Grid` to build flexible multi-column layouts.

<demo src="./__demos__/GridLayout.en-US.tsx"></demo>

### Group State

Passing `value !== undefined` puts `Radio.Group` in controlled mode, retaining the current selection unless the parent writes back; `defaultValue` initializes uncontrolled state only. Inside a group, `Radio.Group` emits `onValueChange` and `onChange(value, event?)` once per user proposal.

Native `checked` state, ARIA attributes, and visual selection stay synchronized with the model. `disabled`, `readOnly`, and `status` inherit from `Form` when omitted, and child radios cannot bypass group-level disabled or read-only restrictions.

<demo src="./__demos__/GroupState.en-US.tsx"></demo>

### Segment Sizes

Supports `variant="capsule"`, `variant="enclosed"`, and `variant="outline"`. `Radio.Group` `size` accepts `xs / sm / md / lg / xl`, scaling segment height, font size, padding, and minimum width together while default circular `Radio` indicators do not scale with `size`. Omitted sizes inherit from the form or global config and default to `md`; group `variant` takes precedence over children.

<demo src="./__demos__/ButtonSizes.en-US.tsx"></demo>

## Options and value model

### Control Value

A `Radio` value is `string | number | boolean | null`, where `null` means unselected; clicking an already selected radio does not clear it, while parents can write `null` to reset. Initialize uncontrolled state with `defaultValue`; user activation calls `onValueChange` followed by `onChange(value, event?)` (`event` is `undefined` for imperative calls).

Imperative refs expose `select()`, `focus(options?)`, and `blur()`. Disabled controls block selection and focus; `readOnly` controls remain focusable without mutating the value.

<demo src="./__demos__/ControlValue.en-US.tsx"></demo>

### Option Data

Accepts primitive values or option objects. `fieldNames` remaps `label / value / disabled / readonly`; `renderLabel` receives `{ data, checked }` and takes precedence over per-option label renderers, falling back to the stringified value when no label is given.

Supplying `options` (including `[]`) replaces `children`. Option values must be strings, finite numbers, or booleans; invalid or duplicate same-type values are ignored after the first occurrence. `false`, `0`, `''`, and `'0'` remain distinct options, while `null` represents an unselected `Radio.Group`.

<demo src="./__demos__/OptionData.en-US.tsx"></demo>

### Controlled

Control a standalone `Radio` via `modelValue` and `onValueChange` (or `Radio.Group` via `value` and `onValueChange`), or use `defaultValue` for uncontrolled initialization.

<demo src="./__demos__/ValueBinding.en-US.tsx"></demo>

## Interaction and keyboard

### State Lab

Toggle `disabled`, `readOnly`, and `status="danger"` against the same option to inspect visual and interactive feedback; error styling alone does not trigger form validation.

The component also supports `editMode` (`direct / click / dblclick`, inheriting from `FormItem` and `Form`), deferred popup guards via `beforeCommit` and `open / defaultOpen / onOpenChange`, independent `readPretty` display with `renderRead` and `emptyValue`, and async `options` loaders with `onLoadError`.

<demo src="./__demos__/InteractionStates.en-US.tsx"></demo>

### Keyboard Navigation

Tab enters the checked option (or the first enabled option when none is selected); arrow keys wrap around and Home / End jump to the first or last enabled item. Read-only items can receive focus without changing the value, and navigation does not intercept unrelated buttons nearby.

<demo src="./__demos__/KeyboardGroup.en-US.tsx"></demo>

## Control and content customization

### Native Control

Backed by a native `input[type="radio"]`. Group `name` participates in native form submission and can be overridden per item; `aria-label` and other native input attributes forward to the underlying `input` while `type`, `checked`, `disabled`, and `tabIndex` remain component-managed. Use `checkedIcon` / `uncheckedIcon` to replace only the indicator icon, or `renderRadio` to replace the entire visible control.

<demo src="./__demos__/NativeControls.en-US.tsx"></demo>

### Custom Radio

Use `renderRadio` to customize the radio presentation, such as checkable tags or custom selection cards.

<demo src="./__demos__/TagAndCard.en-US.tsx"></demo>

## Async options

### Async Options

Enable manual resolution to queue local `Promise` requests and settle them in any order: only the latest active request updates options, and removing options invalidates in-flight requests without clearing the selected business value. Option loading, removal, and external value updates never increment user change callbacks, and keyboard focus is preserved when matching values reload.

<demo src="./__demos__/AsyncSelection.en-US.tsx"></demo>
