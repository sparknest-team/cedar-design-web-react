## Tag API

Import `Tag`, `TagProps`, `TagInstance`, `TagColor`, and `TagVariant` from `@cedar-design/ui-react/tag`, and import its stylesheet from `@cedar-design/ui-react/tag/style`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Size of the tag. |
| `status` | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger'` | `'default'` | Semantic status color applied when `color` is not specified. |
| `variant` | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'tonal'` | Surface appearance variant (`default` is solid filled; `tonal` is soft translucent). |
| `color` | `TagColor \| string` | `-` | Preset palette color (`'red'`, `'orangered'`, `'orange'`, `'gold'`, `'lime'`, `'green'`, `'cyan'`, `'blue'`, `'brand'`, `'purple'`, `'pinkpurple'`, `'magenta'`, `'gray'`) or a custom CSS color string. |
| `textColor` | `string` | `-` | Custom text color of the tag. |
| `shape` | `'default' \| 'rounded' \| 'pill'` | `'default'` | Outer corner shape of the tag. |
| `nowrap` | `boolean` | `false` | Prevents text wrapping inside the tag. |
| `checkable` | `boolean` | `false` | Enables checkable selection interaction (exposes `role="checkbox"` and `Enter` / `Space` keyboard toggling). |
| `value` | `boolean` | `-` | Controlled checked state when `checkable` is enabled. |
| `defaultValue` | `boolean` | `true` | Initial checked state in uncontrolled mode when `checkable` is enabled. |
| `closable` | `boolean` | `false` | Renders a separate interactive close control. |
| `show` | `boolean` | `-` | Controlled visibility state of the tag. |
| `defaultShow` | `boolean` | `true` | Initial visibility state of the tag in uncontrolled mode. |
| `closeButtonAriaLabel` | `string` | `-` | Accessible name for the close control; defaults to the localized close label. |
| `loading` | `boolean` | `false` | Marks an operation as pending; blocks selection and removes the close control while pending. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Tag label or custom content. |
| `icon` | `ReactNode` | Leading icon node. |
| `closeIcon` | `ReactNode` | Custom icon node for the close control. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(checked: boolean) => void` | Fired first when a checkable tag toggles, reporting the proposed checked state. |
| `onChange` | `(checked: boolean) => void` | Fired after `onValueChange` with the proposed checked state. |
| `onCheck` | `(checked: boolean, event: MouseEvent<HTMLSpanElement>) => void` | Fired after `onChange` with the proposed checked state and the activation mouse event. |
| `onShowChange` | `(visible: boolean) => void` | Fired with `false` when the close control is activated. |
| `onClose` | `(event: MouseEvent<HTMLSpanElement>) => void` | Fired after `onShowChange` with the click event from the close control. |

### Ref

`ref` (`TagInstance`, i.e., `HTMLSpanElement`) forwards the root `<span>` DOM element.
