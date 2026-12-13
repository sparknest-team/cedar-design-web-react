## Color API

Import `Color`, `ColorProps`, and `ColorInstance` from `@cedar-design/ui-react/color`. The stylesheet is `@cedar-design/ui-react/color/style`.

### Color Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | - | Controlled color string or configured empty value. |
| `defaultValue` | `string` | - | Initial uncontrolled color string. |
| `format` | `'hex' \| 'rgb'` | - | Output color format (`'hex'` or `'rgb'`). |
| `disabledAlpha` | `boolean` | `false` | Disables editing the opacity (alpha) channel. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Built-in color trigger size. |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | Trigger surface variant; inherits `InputGroup` when omitted and falls back to `'outline'`. |
| `error` | `boolean` | - | Explicit error state; inherits form validation state when omitted. |
| `showText` | `boolean` | `false` | Displays the formatted color string inside the trigger. |
| `showPreset` | `boolean` | `false` | Shows preset color swatches in the picker panel. |
| `presetColors` | `readonly string[]` | - | Custom preset swatch colors. |
| `showHistory` | `boolean` | `false` | Shows recently used history swatches in the picker panel. |
| `historyColors` | `readonly string[]` | - | History swatch color strings. |
| `disabled` | `boolean` | - | Disables the field; inherits form state when omitted. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `readOnly` | `boolean` | - | Makes the field read-only; inherits form state when omitted. |
| `colorPickerProps` | `Partial<ColorPickerProps>` | `{}` | Additional options forwarded to the underlying `ColorPicker`. |
| `aria-label` | `string` | - | Accessible label naming the color field. |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | - | Editing mode; defaults to `'direct'`. Use `'click'` or `'dblclick'` for popup draft editing where confirming publishes the value. |
| `open` | `boolean` | - | Controlled open state of the picker popup or deferred editor. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled open state. |
| `popupContainer` | `PopupContainer` | - | Mount target for the picker popup or deferred editor (`false` renders inline). |
| `beforeCommit` | `BeforeFieldCommit<string \| null \| undefined>` | - | Guard run before confirming a deferred edit; may return a boolean or `Promise`, or call `done`, and can use `context.signal` for cancellation. |
| `readPretty` | `boolean` | - | Enables read-pretty presentation; inherits form state when omitted. |
| `emptyText` | `string` | - | Fallback text displayed for empty values in `readPretty` mode. |
| `emptyValues` | `readonly unknown[]` | - | Values treated as empty, overriding any inherited form list. |
| `clearable` | `boolean` | `false` | Enables the clear action in deferred popup editing. |
| `emptyValue` | `string \| null \| undefined \| (() => string \| null \| undefined)` | - | Value emitted when the popup clear action runs. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderRead` | `(value: string \| null \| undefined, text: string) => ReactNode` | Custom renderer for `readPretty` presentation. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null \| undefined) => void` | Receives the latest published color or empty value. |
| `onChange` | `(value: string \| null \| undefined) => void` | Receives the latest published color or empty value alongside `onValueChange`. |
| `onOpenChange` | `(open: boolean) => void` | Fires when the picker popup or deferred editor visibility changes. |

### Ref

`ref` (`ColorInstance`, `ColorPickerInstance`) points to the built-in trigger button or editing panel element according to the active presentation.
