## SplitButton API

Import `SplitButton`, `SplitButtonProps`, and `SplitButtonInstance` from `@cedar-design/ui-react/split-button` and its stylesheet from `@cedar-design/ui-react/split-button/style`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `buttonProps` | `ButtonProps` | - | Individual `Button` props forwarded to the primary action button. Clicking the primary button invokes `buttonProps.onClick` before top-level `onClick`. |
| `triggerButtonProps` | `ButtonProps` | - | Individual `Button` props forwarded to the menu trigger button, including an accessible trigger name via `aria-label` or `aria-labelledby` (defaults to localized `"More actions"` text when omitted). |
| `disabled` | `boolean` | `false` | Disables both the primary button and the menu trigger button. Individual buttons can also be disabled via `buttonProps.disabled` or `triggerButtonProps.disabled`. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Button group size; falls back to `ConfigProvider` size or `'md'`. |
| `variant` | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'outline'` | Visual variant of the button group. |
| `shape` | `'default' \| 'rounded' \| 'pill'` | `'default'` | Outer corner shape of the split button group. |
| `status` | `'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` | Semantic status of the button group. |
| `color` | `string` | - | Custom surface or accent color for the button group. |
| `textColor` | `string` | - | Custom text color for the button group. |
| `elevation` | `boolean \| number` | `false` | Elevation level of the button group. |
| `open` | `boolean` | - | Controlled visibility of the dropdown menu. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled visibility of the dropdown menu. |
| `trigger` | `TriggerEvent \| readonly TriggerEvent[]` | `'click'` | Menu trigger mode (such as `'click'`, `'hover'`, `'focus'`, `'contextMenu'`, or `'manual'`). |
| `hideOnSelect` | `boolean` | `true` | Whether selecting a menu option automatically closes the menu. |
| `placement` | `TriggerPlacement` | `'bottom'` | Popup placement relative to the menu trigger button. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Portal mount container for the menu popup, or `false` to render inline. |
| `popupMaxHeight` | `boolean \| number` | `true` | Maximum height constraint for the menu popup, accepting a boolean or pixel height. |
| `popupClass` | `string \| readonly unknown[] \| Record<string, unknown>` | - | Additional class names applied to the popup element. |
| `offsetX` | `number \| string` | `0` | Horizontal popup offset. |
| `offsetY` | `number \| string` | `0` | Vertical popup offset. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Label or content of the primary action button. |
| `content` | `ReactNode` | Secondary menu content, typically declared with `MenuOption` items. |
| `icon` | `ReactNode \| ((open: boolean) => ReactNode)` | Icon for the menu trigger button, accepting a React node or a function of the current `open` state. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: React.MouseEvent<ButtonInstance>) => void` | Fired when the primary action button is clicked. |
| `onSelect` | `(value: MenuValue, option: MenuOptionData, event: React.MouseEvent<HTMLElement>) => void` | Fired when a secondary menu option is selected, receiving the value, option data, and click event. |
| `onOpenChange` | `(open: boolean) => void` | Fired when menu visibility changes are requested, receiving the target `open` state. |

### Instance Methods

Access `SplitButtonInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Opens the dropdown menu imperatively. A retained `open()` reference still checks the current disabled state of the menu trigger button. |
| `close` | `() => void` | Closes the dropdown menu imperatively. |
| `resize` | `() => void` | Recalculates and updates the dropdown popup position. |
