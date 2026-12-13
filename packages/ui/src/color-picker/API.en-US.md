## ColorPicker API

Import `ColorPicker`, `ColorPickerProps`, and `ColorPickerInstance` from `@cedar-design/ui-react/color-picker`. The stylesheet is `@cedar-design/ui-react/color-picker/style`.

`id`, `className`, and native attributes apply to the inline panel (`hideTrigger={true}`) or the built-in trigger (`hideTrigger={false}`). When a custom trigger is supplied via `children`, those attributes apply to the popup panel instead; give the custom trigger its own `id` when associating a form label.

### ColorPicker Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | - | Controlled color string. |
| `defaultValue` | `string` | - | Initial uncontrolled color string. |
| `format` | `'hex' \| 'rgb'` | `'hex'` | Formatted output mode (`'hex'` or `'rgb'`). |
| `showPreset` | `boolean` | `false` | Enables the preset color swatches section. |
| `presetColors` | `readonly string[]` | - | Preset swatch color strings; defaults to the built-in palette. |
| `showHistory` | `boolean` | `false` | Enables the history color swatches section. |
| `historyColors` | `readonly string[]` | - | History swatch color strings. |
| `disabled` | `boolean` | `false` | Disables the control; inherits enclosing form disabled state when omitted. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `disabledAlpha` | `boolean` | `false` | Disables the opacity (alpha) slider and translucent output. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Size of the built-in trigger button when `hideTrigger` is `false`. |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | Surface variant of the built-in trigger button; inherits `InputGroup` when omitted and falls back to `'outline'`. |
| `error` | `boolean` | - | Explicit error state; inherits form validation state when omitted. |
| `showText` | `boolean` | `false` | Displays the formatted color string inside the built-in trigger button. |
| `hideTrigger` | `boolean` | `true` | Renders an inline color panel when `true`, or a popup trigger with floating panel when `false`. |
| `triggerProps` | `Omit<TriggerProps, 'children' \| 'content'>` | - | Placement and visibility options forwarded to `Trigger` when `hideTrigger` is `false`. |
| `aria-describedby` | `string` | - | Accessible description ID reference, automatically merged with any form error description. |
| `id` | `string` | - | Element ID applied to the inline panel, built-in trigger, or popup panel (when using a custom trigger). |
| `className` | `string` | - | Additional class name on the inline panel, built-in trigger, or popup panel. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactElement \| ((scope: { describedBy?: string }) => ReactElement)` | Custom trigger element when `hideTrigger` is `false`; pass a render function to forward `{ describedBy }` onto the custom trigger. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string) => void` | Receives the formatted color string whenever the serialized color changes. |
| `onChange` | `(value: string) => void` | Receives the formatted color string alongside `onValueChange`. |
| `onOpenChange` | `(open: boolean, value: string) => void` | Fires when popup visibility changes (`hideTrigger={false}`), receiving the open state and current formatted color. |

### Ref

`ref` (`ColorPickerInstance`, `HTMLDivElement | HTMLButtonElement`) points to the inline panel `div` or the built-in trigger `button`.
