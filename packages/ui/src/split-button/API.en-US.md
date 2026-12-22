## API

Import `SplitButton`, `SplitButtonProps`, and `SplitButtonInstance` from `@cedar-design/ui-react/split-button` and its stylesheet from `@cedar-design/ui-react/split-button/style`.

### SplitButton Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `buttonProps` | Individual `Button` props forwarded to the primary action button. Clicking the primary button invokes `buttonProps.onClick` before top-level `onClick`. | `ButtonProps` | - |
| `triggerButtonProps` | Individual `Button` props forwarded to the menu trigger button, including an accessible trigger name via `aria-label` or `aria-labelledby` (defaults to localized `"More actions"` text when omitted). | `ButtonProps` | - |
| `disabled` | Disables both the primary button and the menu trigger button. Individual buttons can also be disabled via `buttonProps.disabled` or `triggerButtonProps.disabled`. | `boolean` | `false` |
| `size` | Button group size; falls back to `ConfigProvider` size or `'md'`. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Visual variant of the button group. | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'outline'` |
| `shape` | Outer corner shape of the split button group. | `'default' \| 'rounded' \| 'pill'` | `'default'` |
| `status` | Semantic status of the button group. | `'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `color` | Custom surface or accent color for the button group. | `string` | - |
| `textColor` | Custom text color for the button group. | `string` | - |
| `elevation` | Elevation level of the button group. | `boolean \| number` | `false` |
| `open` | Controlled visibility of the dropdown menu. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled visibility of the dropdown menu. | `boolean` | `false` |
| `trigger` | Menu trigger mode (such as `'click'`, `'hover'`, `'focus'`, `'contextMenu'`, or `'manual'`). | `TriggerEvent \| readonly TriggerEvent[]` | `'click'` |
| `hideOnSelect` | Whether selecting a menu option automatically closes the menu. | `boolean` | `true` |
| `placement` | Popup placement relative to the menu trigger button. | `TriggerPlacement` | `'bottom'` |
| `popupContainer` | Portal mount container for the menu popup, or `false` to render inline. | `string \| HTMLElement \| false` | - |
| `popupMaxHeight` | Maximum height constraint for the menu popup, accepting a boolean or pixel height. | `boolean \| number` | `true` |
| `popupClass` | Additional class names applied to the popup element. | `string \| readonly unknown[] \| Record<string, unknown>` | - |
| `offsetX` | Horizontal popup offset. | `number \| string` | `0` |
| `offsetY` | Vertical popup offset. | `number \| string` | `0` |

### SplitButton Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Label or content of the primary action button. |
| `content` | `ReactNode` | Secondary menu content, typically declared with `MenuOption` items. |
| `icon` | `ReactNode \| ((open: boolean) => ReactNode)` | Icon for the menu trigger button, accepting a React node or a function of the current `open` state. |

### SplitButton Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: React.MouseEvent<ButtonInstance>) => void` | Fired when the primary action button is clicked. |
| `onSelect` | `(value: MenuValue, option: MenuOptionData, event: React.MouseEvent<HTMLElement>) => void` | Fired when a secondary menu option is selected, receiving the value, option data, and click event. |
| `onOpenChange` | `(open: boolean) => void` | Fired when menu visibility changes are requested, receiving the target `open` state. |

### SplitButton Methods

Access `SplitButtonInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Opens the dropdown menu imperatively. A retained `open()` reference still checks the current disabled state of the menu trigger button. |
| `close` | `() => void` | Closes the dropdown menu imperatively. |
| `resize` | `() => void` | Recalculates and updates the dropdown popup position. |

## Types

```ts
import {
  SplitButton,
  type SplitButtonActionProps,
  type SplitButtonInstance,
  type SplitButtonProps,
} from '@cedar-design/ui-react'
```

```ts
export type SplitButtonActionProps = ButtonProps
```

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page. The appearance of composed controls follows the public variables of `button`, `menu`; a shared variable can affect other controls in the same DOM subtree.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
