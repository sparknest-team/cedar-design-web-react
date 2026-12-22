Color selection **panel** (rendered without a trigger by default when `hideTrigger={true}`); use `Color` for form input fields.

`FormItem` error descriptions are associated with the inline panel or built-in trigger button while preserving any existing `aria-describedby`. When rendering a custom trigger with `hideTrigger={false}`, pass a function as `children` to bind the merged `describedBy` value onto the interactive element's `aria-describedby`. Put the label's target `id` (`htmlFor`) on the custom interactive element itself; in custom-trigger mode, `ColorPicker`'s own `id` applies to the popup panel, so supply a distinct value if both are set to avoid duplicate IDs when open.

```tsx
<CColorPicker hideTrigger={false}>
  {({ describedBy }) => (
    <CButton aria-describedby={describedBy}>Choose color</CButton>
  )}
</CColorPicker>
```

When a `FormItem` label has no explicit target, the inline panel is named as a `group` by that label, while the built-in trigger button combines the label with its localized action text (including when the label target matches the built-in button's `id`). Explicit `aria-label` or `aria-labelledby` takes precedence; give each field an explicit name when a `FormItem` contains multiple fields.

## Basic examples

### Basic usage

<demo src="./__demos__/ColorPickerDemo.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

<demo src="./__demos__/Appearance.en-US.tsx"></demo>

### Disabled

<demo src="./__demos__/ColorPickerDisabled.en-US.tsx"></demo>

## Content and presentation

### Colors

A history swatch updates RGB and opacity together. Turn off “Accept color changes” to keep the controlled value fixed.

<demo src="./__demos__/ColorPickerHistory.en-US.tsx"></demo>

## Data and options

### Format

The panel format changes the input fields. Output format controls the value emitted on the next color change.

<demo src="./__demos__/ColorPickerFormat.en-US.tsx"></demo>
