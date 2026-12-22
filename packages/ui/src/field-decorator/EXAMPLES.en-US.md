FieldDecorator is the presentation shell for Input, Textarea, Select, and date/time controls, handling borders, sizes, floating hints, prefixes/suffixes, and the clear button without managing input values, form validation, or popup visibility.

- Three variants: `outline` (default), `filled`, and `standard`. Consumers can choose their own default variant explicitly.
- Five sizes: `xs / sm / md / lg / xl`, defaulting to `md`.
- `hint` defaults to `false`; Input disables the floating hint when FormItem already renders an external label.
- The clear button renders only when the field is editable and non-empty (`0` counts as non-empty, `[]` as empty), appearing on hover/focus and remaining visible under touch media queries.
- Default buttons read accessible labels from the global locale system without maintaining a private component dictionary.
- Content column sizing is tracked with `ResizeObserver` across prefix changes and hidden-to-visible transitions, cleaning up on unmount.

Focused inputs do not draw an additional outer outline; existing variant borders, underlines, or backgrounds provide focus feedback across consumers such as Input, Textarea, Date, and Time. Input, textarea, and numeric-input carets use `currentColor` (controlled by `--c-field-caret-color`) to match the current text color without a separate error-state override.

## Basic examples

### Control Sizes

Switch across five `size` steps and three field variants to compare the height of Input, Button, Select, date/time, and other single-line form controls. Button uses `outline` here, and Date / Time fields are shown instead of standalone DatePicker / TimePicker panels. The demo also covers populated values, clearing, tag removal, and multi-select with long tags: with `tagNowrap`, Select and Cascader keep the same single-line height, truncate long tag labels while keeping close icons, scroll the tag row horizontally, and pin the clear button and arrow outside. Truncated tag text can be inspected on hover, keyboard focus, or tap and dismissed via outside click or Escape without altering selection. Multiline text and wrapping multi-select fields grow with their content.

<demo src="./__demos__/ControlSizes.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/Appearance.en-US.tsx"></demo>

## Loading and waiting

### Shared field loading

`loading` displays the shared field loading state; `loadingMode` is `"default"` (indicator) or `"line"` (an indeterminate bottom line), defaulting to `"default"`. Rendering belongs to FieldDecorator and does not implicitly change `disabled` or `readOnly`—set those states separately when editing should be blocked.

<demo src="./__demos__/FieldDecoratorLoading.en-US.tsx"></demo>
