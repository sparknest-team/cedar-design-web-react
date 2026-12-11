## FieldDecorator API

Import `FieldDecorator`, `FieldDecoratorProps`, and `FieldDecoratorInstance` from `@cedar-design/ui-react/field-decorator`, and its stylesheet from `@cedar-design/ui-react/field-decorator/style`. `FieldDecorator` adds a border, floating label, loading indicator, and adornments around the control passed as `children`; pass the current field state from your control or form.

A composite control can supply its own accessible name—for example, `Date` uses the floating hint as a visual cue while its inner input carries the native name and description. Use `--c-field-*` CSS variables for shared styling, and apply caret styles directly on the native control.

### FieldDecorator Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tag` | `'div' \| 'span'` | `'div'` | HTML element tag rendered for the outer wrapper. |
| `title` | `string` | - | Native `title` tooltip on the wrapper element. |
| `id` | `string` | - | Give the native child control the same `id` so the visible floating label associates with it. |
| `placeholder` | `string` | - | Label text displayed by the floating hint when `hint` is enabled. |
| `hint` | `boolean` | `false` | Enables the floating label; disabled by default. |
| `hintCenter` | `boolean` | `true` | Vertically centers an unfloated hint; set to `false` for multiline layouts. |
| `value` | `unknown` | - | Current field value used to float the label and toggle the clear button. `0` and `false` count as values, whereas `[]`, `""`, `null`, and `undefined` count as empty. |
| `focused` | `boolean` | `false` | Marks the wrapper as focused (floats the label and applies focus styling). |
| `composing` | `boolean` | `false` | Marks active IME composition so the floating label stays floated while composing. |
| `disabled` | `boolean` | `false` | Applies disabled shell styling; set native disabled state and accessible descriptions on the actual control. |
| `readOnly` | `boolean` | `false` | Applies read-only shell styling; set native `readOnly` on the actual control. |
| `error` | `boolean` | `false` | Applies error shell styling. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Field wrapper size. |
| `variant` | `'outline' \| 'filled' \| 'standard'` | `'outline'` | Visual shell variant. |
| `line` | `boolean` | `true` | Shows the border or underline; set to `false` to hide it. |
| `clearable` | `boolean` | `false` | Shows a clear button when the field is editable (neither disabled nor read-only) and filled. |
| `loading` | `boolean` | `false` | Marks the wrapper busy while keeping the control's disabled state independent. |
| `loadingMode` | `'default' \| 'line'` | `'default'` | `'default'` renders an inline indicator (customizable via `loadingIcon`); `'line'` renders a bottom progress line. |
| `textColor` | `string` | - | Custom shell text color. |
| `focusColor` | `string` | - | Custom border or line color while focused. |
| `blurColor` | `string` | - | Custom border or line color while unfocused. |
| `cursor` | `CSSProperties['cursor']` | - | Custom CSS cursor on the wrapper when not disabled. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Inner control wrapped by the decorator shell. |
| `prefix` | `ReactNode` | Adornment node rendered before the control. |
| `suffix` | `ReactNode` | Adornment node rendered after the control. |
| `loadingIcon` | `ReactNode` | Custom loading indicator icon when `loadingMode` is `'default'`. |
| `renderClearIcon` | `(scope: ClearIconScope) => ReactNode` | Custom clear button renderer; spread `scope.buttonProps` onto a custom button to preserve its accessible name, focus, and click behavior. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClear` | `(event: MouseEvent<HTMLElement>) => void` | Fires when the clear button is activated, requesting a value reset from the caller. |

### Ref

`ref` (`FieldDecoratorInstance`, `HTMLElement`) points to the outer `div` or `span` wrapper element.
