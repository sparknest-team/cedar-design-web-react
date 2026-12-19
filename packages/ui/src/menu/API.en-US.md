## Menu API

Import `Menu`, `MenuOption`, `MenuProps`, and `MenuInstance` from `@cedar-design/ui-react/menu`. The stylesheet is `@cedar-design/ui-react/menu/style`.

### Menu Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `MenuOptionData[]` | `[]` | Item (`type: 'item'`), group (`'group'`), or divider (`'divider'`) option records. |
| `fieldNames` | `MenuFieldNames` (`{ label?, value?, children?, disabled? }`) | - | Maps `label`, `value`, `children`, and `disabled` to custom application keys. |
| `modelValue` | `MenuValue` | - | Controlled selected option value. |
| `defaultValue` | `MenuValue` | - | Initial uncontrolled selected option value. |
| `submenuTrigger` | `'click' \| 'hover'` | `'hover'` | Opens nested submenus on click or pointer hover. |
| `hideOnSelect` | `boolean` | `true` | Closes the menu automatically when an item is selected. If a selection callback closes and reopens the menu, the new opening remains visible. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Menu size token. |
| `disabled` | `boolean` | `false` | Disables menu interaction. |
| `reference` | `Reference` (`HTMLElement \| SVGElement \| string`) | - | External element or selector used as the trigger anchor. |
| `trigger` | `TriggerEvent \| TriggerEvent[]` | `'click'` | Trigger interaction mode such as `'click'`, `'hover'`, or `'contextMenu'`. |
| `open` | `boolean` | - | Controlled popup open state. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled popup open state. |
| `placement` | `MenuPlacement` | `'bottom'` | Popup placement relative to the reference element. |
| `strategy` | `'absolute' \| 'fixed'` | `'absolute'` | Positioning strategy for the floating panel. |
| `popupContainer` | `PopupContainer` (`string \| HTMLElement \| false`) | - | Mount target for the floating panel (`false` renders inline). |
| `popupClass` | `PopupClassValue` | - | Additional class names applied to the popup container. |
| `offsetX` | `number \| string` | `0` | Horizontal coordinate offset of the popup panel. |
| `offsetY` | `number \| string` | `0` | Vertical coordinate offset of the popup panel. |
| `popupMaxHeight` | `boolean \| number` | `true` | Constrains maximum panel height (default limit when `true`, or an explicit pixel number); the panel scrolls when constrained. |
| `elevation` | `boolean \| number` | `true` | Controls floating panel shadow elevation. |
| `unmountOnClose` | `boolean` | `true` | Unmounts popup panel contents once closed. |
| `closeOnClickReference` | `boolean` | `true` | Closes an open menu when clicking the trigger reference again. |
| `autoFitPopupWidth` | `boolean` | `false` | Matches the popup width to the reference element width. |
| `mouseEnterDelay` | `number` | `100` | Hover open delay in milliseconds. |
| `mouseLeaveDelay` | `number` | `100` | Hover close delay in milliseconds. |
| `cover` | `boolean` | `false` | Positions the popup over the reference element. |
| `alignPoint` | `boolean` | `false` | Aligns the popup to the pointer coordinates (commonly paired with `contextMenu`). |

### Menu Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | Child element used as the menu trigger. |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | Custom reference renderer; preserve the bindings returned by `scope.bindReference(...)`. |
| `optionLabel` | `(context: MenuRenderContext) => ReactNode` | Customizes item labels from `{ option, active, level }` (original option record, active state, and nesting level). |
| `optionIcon` | `(context: MenuRenderContext) => ReactNode` | Customizes item leading icons from `{ option, active, level }`. |
| `optionExtra` | `(context: MenuRenderContext) => ReactNode` | Customizes item trailing extra content from `{ option, active, level }`. |
| `content` | `ReactNode` | Custom menu body content (can compose standalone `MenuOption` elements). |
| `footer` | `ReactNode` | Custom menu footer content. |
| `empty` | `ReactNode` | Custom empty state displayed when no menu items are rendered. |

### Menu Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onModelValueChange` | `(value: MenuValue) => void` | Fires when the selected value updates; a selection emits `onModelValueChange` before `onSelect`. |
| `onSelect` | `(value: MenuValue, option: MenuOptionData, event: MouseEvent<HTMLElement>) => void` | Fires after `onModelValueChange` when a menu option is selected, receiving the value, original option record, and mouse event. |
| `onOpenChange` | `(open: boolean) => void` | Fires when menu visibility requests an update. |
| `onOpen` | `() => void` | Fires when the popup begins opening. |
| `onOpened` | `() => void` | Fires after the popup open transition completes. |
| `onClose` | `() => void` | Fires when the popup begins closing. |
| `onClosed` | `() => void` | Fires after the popup close transition completes. |
| `onKeyEscape` | `() => void` | Fires when `Escape` is pressed while the menu is open. |

### Menu Instance Methods

`MenuInstance` (accessed via `ref`) also exposes read-only `computedOpen` (whether the menu is currently open), `menu` (underlying `TriggerInstance | null`), and `panel` (`HTMLDivElement | null`).

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Imperatively opens the menu. |
| `close` | `() => void` | Imperatively closes the menu. |
| `resize` | `() => void` | Recomputes popup position and constrained panel height. |
| `focusReference` | `() => void` | Restores focus to the trigger reference element. |
| `setReference` | `(reference?: Reference) => void` | Imperatively assigns an external reference anchor. |

### MenuOption Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `MenuValue` | - | Identity value for the standalone menu option. |
| `disabled` | `boolean` | `false` | Disables interaction on the option. |
| `highlight` | `boolean` | `false` | Applies active highlight styling regardless of menu selection state. |
| `ripple` | `boolean` | `true` | Enables click ripple feedback on the option button. |
| `option` | `MenuOptionData` | - | Underlying option record forwarded to selection handlers. |
| `childrenTrigger` | `boolean` | `false` | Marks the option as a submenu trigger so clicking does not commit leaf selection. |
| `uninjectContext` | `boolean` | `false` | Opts out of the enclosing `Menu` selection context. |

### MenuOption Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `label` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | Fallback label rendered when `children` is omitted. |
| `children` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | Primary option label content (takes precedence over `label`). |
| `icon` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | Leading icon content for the option. |
| `suffix` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | Trailing content rendered at the end of the option row. |

### MenuOption Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | Handles option clicks; call `event.preventDefault()` to veto enclosing `Menu` selection. |

### MenuOption Instance Methods

`MenuOptionInstance` extends `HTMLButtonElement` and exposes read-only `root`, `isFocusing`, and `optionSelected` states alongside the methods below.

| Method | Signature | Description |
| --- | --- | --- |
| `handleClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | Runs the option click pipeline, respecting `disabled` and `event.preventDefault()`. |
| `handleSelect` | `(event: MouseEvent<HTMLButtonElement>) => void` | Commits this option directly to the enclosing `Menu` selection context. |
