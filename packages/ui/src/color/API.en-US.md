## API

Import `Color`, `ColorProps`, and `ColorInstance` from `@cedar-design/ui-react/color`. The stylesheet is `@cedar-design/ui-react/color/style`.

### Color Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled color string or configured empty value. | `string \| null` | - |
| `defaultValue` | Initial uncontrolled color string. | `string` | - |
| `format` | Output color format (`'hex'` or `'rgb'`). | `'hex' \| 'rgb'` | - |
| `disabledAlpha` | Disables editing the opacity (alpha) channel. | `boolean` | `false` |
| `size` | Built-in color trigger size. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Trigger surface variant; inherits `InputGroup` when omitted and falls back to `'outline'`. | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `showText` | Displays the formatted color string inside the trigger. | `boolean` | `false` |
| `showPreset` | Shows preset color swatches in the picker panel. | `boolean` | `false` |
| `presetColors` | Custom preset swatch colors. | `readonly string[]` | - |
| `showHistory` | Shows recently used history swatches in the picker panel. | `boolean` | `false` |
| `historyColors` | History swatch color strings. | `readonly string[]` | - |
| `disabled` | Disables the field; inherits form state when omitted. | `boolean` | - |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | Makes the field read-only; inherits form state when omitted. | `boolean` | - |
| `colorPickerProps` | Additional options forwarded to the underlying `ColorPicker`. | `Partial<ColorPickerProps>` | `{}` |
| `aria-label` | Accessible label naming the color field. | `string` | - |
| `editMode` | Editing mode; defaults to `'direct'`. Use `'click'` or `'dblclick'` for popup draft editing where confirming publishes the value. | `'direct' \| 'click' \| 'dblclick'` | - |
| `open` | Controlled open state of the picker popup or deferred editor. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled open state. | `boolean` | `false` |
| `popupContainer` | Mount target for the picker popup or deferred editor (`false` renders inline). | `PopupContainer` | - |
| `beforeCommit` | Guard run before confirming a deferred edit; may return a boolean or `Promise`, or call `done`, and can use `context.signal` for cancellation. | `FormBeforeFieldCommit<string \| null \| undefined>` | - |
| `readPretty` | Enables read-pretty presentation; inherits form state when omitted. | `boolean` | - |
| `emptyText` | Fallback text displayed for empty values in `readPretty` mode. | `string` | - |
| `emptyValues` | Values treated as empty, overriding any inherited form list. | `readonly unknown[]` | - |
| `clearable` | Enables the clear action in deferred popup editing. | `boolean` | `false` |
| `emptyValue` | Value emitted when the popup clear action runs. | `string \| null \| undefined \| (() => string \| null \| undefined)` | - |

### Color Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderRead` | `(value: string \| null \| undefined, text: string) => ReactNode` | Custom renderer for `readPretty` presentation. |

### Color Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null \| undefined) => void` | Receives the latest published color or empty value. |
| `onChange` | `(value: string \| null \| undefined) => void` | Receives the latest published color or empty value alongside `onValueChange`. |
| `onOpenChange` | `(open: boolean) => void` | Fires when the picker popup or deferred editor visibility changes. |

### Color Methods

`ref` (`ColorInstance`, `ColorPickerInstance`) points to the built-in trigger button or editing panel element according to the active presentation.

## Types

```ts
import {
  Color,
  type ColorInstance,
  type ColorProps,
  type ColorValue,
  type ColorVariant,
} from '@cedar-design/ui-react'
```

```ts
export type ColorVariant = ColorPickerVariant
export type ColorValue = string | null | undefined
```

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page. The appearance of composed controls follows the public variables of `color-picker`; a shared variable can affect other controls in the same DOM subtree.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
