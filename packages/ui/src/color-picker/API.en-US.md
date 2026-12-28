## API

Import `ColorPicker`, `ColorPickerProps`, and `ColorPickerInstance` from `@cedar-design/ui-react/color-picker`. The stylesheet is `@cedar-design/ui-react/color-picker/style`.

`id`, `className`, and native attributes apply to the inline panel (`hideTrigger={true}`) or the built-in trigger (`hideTrigger={false}`). When a custom trigger is supplied via `children`, those attributes apply to the popup panel instead; give the custom trigger its own `id` when associating a form label.

### ColorPicker Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled color string. | `string` | - |
| `defaultValue` | Initial uncontrolled color string. | `string` | - |
| `format` | Formatted output mode (`'hex'` or `'rgb'`). | `'hex' \| 'rgb'` | `'hex'` |
| `showPreset` | Enables the preset color swatches section. | `boolean` | `false` |
| `presetColors` | Preset swatch color strings; defaults to the built-in palette. | `readonly string[]` | - |
| `showHistory` | Enables the history color swatches section. | `boolean` | `false` |
| `historyColors` | History swatch color strings. | `readonly string[]` | - |
| `disabled` | Disables the control; inherits enclosing form disabled state when omitted. | `boolean` | `false` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `disabledAlpha` | Disables the opacity (alpha) slider and translucent output. | `boolean` | `false` |
| `size` | Size of the built-in trigger button when `hideTrigger` is `false`. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Surface variant of the built-in trigger button; inherits `InputGroup` when omitted and falls back to `'outline'`. | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `showText` | Displays the formatted color string inside the built-in trigger button. | `boolean` | `false` |
| `hideTrigger` | Renders an inline color panel when `true`, or a popup trigger with floating panel when `false`. | `boolean` | `true` |
| `triggerProps` | Placement and visibility options forwarded to `Trigger` when `hideTrigger` is `false`. | `Omit<TriggerProps, 'children' \| 'content'>` | - |
| `aria-describedby` | Accessible description ID reference, automatically merged with any form error description. | `string` | - |
| `id` | Element ID applied to the inline panel, built-in trigger, or popup panel (when using a custom trigger). | `string` | - |
| `className` | Additional class name on the inline panel, built-in trigger, or popup panel. | `string` | - |

### ColorPicker Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactElement \| ((scope: { describedBy?: string }) => ReactElement)` | Custom trigger element when `hideTrigger` is `false`; pass a render function to forward `{ describedBy }` onto the custom trigger. |

### ColorPicker Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string) => void` | Receives the formatted color string whenever the serialized color changes. |
| `onChange` | `(value: string) => void` | Receives the formatted color string alongside `onValueChange`. |
| `onOpenChange` | `(open: boolean, value: string) => void` | Fires when popup visibility changes (`hideTrigger={false}`), receiving the open state and current formatted color. |

### ColorPicker Methods

`ref` (`ColorPickerInstance`, `HTMLDivElement | HTMLButtonElement`) points to the inline panel `div` or the built-in trigger `button`.

## Types

```ts
import {
  ColorPicker,
  type ColorPickerColor,
  type ColorPickerHSV,
  type ColorPickerInstance,
  type ColorPickerProps,
  type ColorPickerRGB,
  type ColorPickerSlots,
  type ColorPickerTriggerScope,
  type ColorPickerTriggerSlotProps,
  type ColorPickerVariant,
} from '@cedar-design/ui-react'
```

```ts
export type ColorPickerVariant = (typeof colorPickerVariants)[number]
export type ColorPickerRGB = ReturnType<typeof import("../_utils/color").hsvToRgb>
export type ColorPickerHSV = ReturnType<typeof import("../_utils/color").rgbToHsv>
export type ColorPickerTriggerScope = ColorPickerTriggerSlotProps
export type ColorPickerInstance = HTMLDivElement | HTMLButtonElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                           | Default / condition                                                                                      | Affected styles                                                    |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `--c-color-picker-control-bar-alpha-margin-top`    | `var(--c-sys-space-8)`                                                                                   | `margin-top`                                                       |
| `--c-color-picker-control-bar-border-radius`       | `10px`                                                                                                   | `border-radius`                                                    |
| `--c-color-picker-control-bar-handle-inner-offset` | `var(--c-sys-space-4)`                                                                                   | `height`, `width`                                                  |
| `--c-color-picker-control-bar-handle-size`         | `var(--c-size-4)`                                                                                        | `height`, `width`                                                  |
| `--c-color-picker-control-bar-height`              | `14px`                                                                                                   | `height`                                                           |
| `--c-color-picker-control-bar-width`               | `182px`                                                                                                  | `width`                                                            |
| `--c-color-picker-error-color`                     | `var(--c-sys-color-status-danger)`                                                                       | Component styling                                                  |
| `--c-color-picker-input-background-color`          | `var(--c-sys-color-fill-subtle)`                                                                                  | `background-color`                                                 |
| `--c-color-picker-input-border-radius`             | `var(--c-sys-radius-sm)`                                                                                 | `border-radius`                                                    |
| `--c-color-picker-input-size-lg-padding`           | `calc((var(--c-field-size-lg-height) - var(--c-color-picker-preview-size-lg)) / 2) var(--c-sys-space-3)` | `padding`                                                          |
| `--c-color-picker-input-size-md-padding`           | `calc((var(--c-field-size-md-height) - var(--c-color-picker-preview-size-md)) / 2) var(--c-sys-space-2)` | `padding`                                                          |
| `--c-color-picker-input-size-sm-padding`           | `calc((var(--c-field-size-sm-height) - var(--c-color-picker-preview-size-sm)) / 2) var(--c-sys-space-2)` | `padding`                                                          |
| `--c-color-picker-input-size-xl-padding`           | `calc((var(--c-field-size-xl-height) - var(--c-color-picker-preview-size-xl)) / 2) var(--c-sys-space-3)` | `padding`                                                          |
| `--c-color-picker-input-size-xs-padding`           | `calc((var(--c-field-size-xs-height) - var(--c-color-picker-preview-size-xs)) / 2) var(--c-sys-space-2)` | `padding`                                                          |
| `--c-color-picker-palette-handle-border-size`      | `var(--c-border-width-2)`                                                                                | `border`                                                           |
| `--c-color-picker-palette-handle-size`             | `var(--c-size-4)`                                                                                        | `height`, `width`                                                  |
| `--c-color-picker-palette-height`                  | `178px`                                                                                                  | `height`                                                           |
| `--c-color-picker-panel-affix-font-size`           | `var(--c-sys-font-size-xs)`                                                                              | `font-size`                                                        |
| `--c-color-picker-panel-alpha-input-width`         | `52px`                                                                                                   | `width`                                                            |
| `--c-color-picker-panel-background-color`          | `var(--c-sys-color-surface-page)`                                                                                    | `background-color`                                                 |
| `--c-color-picker-panel-block-border-radius`       | `var(--c-sys-radius-sm)`                                                                                 | `border-radius`                                                    |
| `--c-color-picker-panel-block-margin`              | `var(--c-sys-space-5)`                                                                                   | `margin`                                                           |
| `--c-color-picker-panel-block-size`                | `var(--c-size-4)`                                                                                        | `height`, `width`                                                  |
| `--c-color-picker-panel-border-color`              | `var(--c-sys-color-border-default)`                                                                                | `border`, `border-inline-end`, `border-inline-start`, `border-top` |
| `--c-color-picker-panel-border-radius`             | `var(--c-sys-radius-sm)`                                                                                 | `border-radius`                                                    |
| `--c-color-picker-panel-box-shadow`                | `var(--c-sys-shadow-md)`                                                                                 | `box-shadow`                                                       |
| `--c-color-picker-panel-checker-size`              | `var(--c-sys-space-4)`                                                                                   | `background-size`                                                  |
| `--c-color-picker-panel-colors-empty-margin-vertical`     | `var(--c-sys-space-8)`                                                                                   | `margin`                                                           |
| `--c-color-picker-panel-colors-list-margin`        | `calc(-1 * var(--c-sys-space-4)) calc(-1 * var(--c-sys-space-2)) 0`                                      | `margin`                                                           |
| `--c-color-picker-panel-colors-section-margin-top` | `var(--c-sys-space-8)`                                                                                   | `margin-top`                                                       |
| `--c-color-picker-panel-colors-wrapper-margin-top` | `var(--c-sys-space-6)`                                                                                   | `margin-top`                                                       |
| `--c-color-picker-panel-empty-font-size`           | `var(--c-sys-font-size-md)`                                                                              | `font-size`                                                        |
| `--c-color-picker-panel-format-padding-left`       | `var(--c-sys-space-4)`                                                                                   | `padding-inline-start`                                             |
| `--c-color-picker-panel-format-select-width`       | `58px`                                                                                                   | `width`                                                            |
| `--c-color-picker-panel-input-group-margin-left`   | `var(--c-sys-space-8)`                                                                                   | `margin-inline-start`                                              |
| `--c-color-picker-panel-input-margin-top`          | `var(--c-sys-space-8)`                                                                                   | `margin-top`                                                       |
| `--c-color-picker-panel-input-padding-horizontal`  | `var(--c-sys-space-5)`                                                                                   | `padding`                                                          |
| `--c-color-picker-panel-padding`                   | `var(--c-sys-space-8)`                                                                                   | `padding`                                                          |
| `--c-color-picker-panel-preview-size`              | `var(--c-size-10)`                                                                                       | `font-size`, `height`, `width`                                     |
| `--c-color-picker-panel-section-title-font-size`   | `var(--c-sys-font-size-xs)`                                                                              | `font-size`                                                        |
| `--c-color-picker-panel-section-title-font-weight` | `var(--c-sys-font-weight-regular)`                                                                       | `font-weight`                                                      |
| `--c-color-picker-panel-width`                     | `260px`                                                                                                  | `width`                                                            |
| `--c-color-picker-preview-border-color`            | `var(--c-sys-color-border-default)`                                                                                | `border`                                                           |
| `--c-color-picker-preview-border-size`             | `var(--c-sys-border-width)`                                                                              | `border`                                                           |
| `--c-color-picker-preview-size-lg`                 | `26px`                                                                                                   | `height`, `padding`, `width`                                       |
| `--c-color-picker-preview-size-md`                 | `var(--c-size-6)`                                                                                        | `height`, `padding`, `width`                                       |
| `--c-color-picker-preview-size-sm`                 | `22px`                                                                                                   | `height`, `padding`, `width`                                       |
| `--c-color-picker-preview-size-xl`                 | `32px`                                                                                                   | `height`, `padding`, `width`                                       |
| `--c-color-picker-preview-size-xs`                 | `var(--c-size-4)`                                                                                        | `height`, `padding`, `width`                                       |
| `--c-color-picker-status-danger-color`             | `var(--c-sys-color-status-danger)`                                                                       | `background-color`, `border-bottom`, `border-color`, `box-shadow`  |
| `--c-color-picker-status-info-color`               | `var(--c-sys-color-status-info)`                                                                         | `background-color`, `border-bottom`, `border-color`, `box-shadow`  |
| `--c-color-picker-status-primary-color`            | `var(--c-sys-color-action-primary)`                                                                      | `background-color`, `border-bottom`, `border-color`, `box-shadow`  |
| `--c-color-picker-status-secondary-color`          | `var(--c-sys-color-content-secondary)`                                                                   | `background-color`, `border-bottom`, `border-color`, `box-shadow`  |
| `--c-color-picker-status-success-color`            | `var(--c-sys-color-status-success)`                                                                      | `background-color`, `border-bottom`, `border-color`, `box-shadow`  |
| `--c-color-picker-status-tertiary-color`           | `var(--c-sys-color-content-tertiary)`                                                                    | `background-color`, `border-bottom`, `border-color`, `box-shadow`  |
| `--c-color-picker-status-warning-color`            | `var(--c-sys-color-status-warning)`                                                                      | `background-color`, `border-bottom`, `border-color`, `box-shadow`  |
| `--c-color-picker-value-font-color`                | `var(--c-sys-color-content-primary)`                                                                                  | `color`                                                            |
| `--c-color-picker-value-font-color-disabled`       | `var(--c-sys-color-content-decorative)`                                                                                  | `color`                                                            |
| `--c-color-picker-value-font-size`                 | `var(--c-field-size-md-font-size)`                                                                       | `font-size`                                                        |
| `--c-color-picker-value-margin-left`               | `var(--c-sys-space-2)`                                                                                   | `margin-inline-start`                                              |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-color-picker-control-bar-alpha-margin-top: var(--c-sys-space-8);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
