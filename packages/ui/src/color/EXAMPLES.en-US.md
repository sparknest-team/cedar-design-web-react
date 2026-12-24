A form color field with a built-in trigger button powered by `ColorPicker`, managing color values via `value` and `onValueChange` (or uncontrolled `defaultValue`). For a standalone panel without a trigger, use `ColorPicker`.

When `disabled` or `readOnly` is omitted, `Color` inherits the surrounding `FormItem` and `Form` state, while explicit `false` overrides the inherited state; disabled or read-only controls cannot open the panel or change the color. The default trigger is a native button supporting `Tab`, `Enter`, and `Space`, receives the supplied `id` for form label association, and lets `aria-label` or `aria-labelledby` override the default combined accessible name; custom trigger children must provide their own accessible name and keyboard handling.

## Basic examples

### Basic usage

- `showText`: Show color value

<demo src="./__demos__/Basic.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/Appearance.en-US.tsx"></demo>

### Size

- `size`: ComponentSize
- `showText`: Show color value

<demo src="./__demos__/ColorSizes.en-US.tsx"></demo>
