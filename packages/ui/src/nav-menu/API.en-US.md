## NavMenu API

Import `NavMenu`, `NavMenuItem`, `NavMenuProps`, and `NavMenuInstance` from `@cedar-design/ui-react/nav-menu`. The stylesheet is `@cedar-design/ui-react/nav-menu/style`.

Retained `NavMenu` and `NavMenuItem` handles always read the latest committed props. Calls made while an instance is hidden by React `Activity` or after unmounting have no effect.

### NavMenu Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `activeItem` | `NavMenuKey \| null` | - | Controls which `NavMenu.Item` business entry is active. This state is independent from an entry's selected option and its open panel. |
| `defaultActiveItem` | `NavMenuKey \| null` | `null` | Initial uncontrolled active business entry key. |
| `mode` | `'vertical' \| 'horizontal'` | `'vertical'` | Layout orientation of the navigation menu. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Size token applied to menu items and business entries. |
| `disabled` | `boolean` | `false` | Disables the navigation menu and its child entries. |
| `options` | `NavMenuOption[]` | `[]` | Tree option records (`'item'`, `'group'`, or `'divider'`). |
| `fieldNames` | `NavMenuFieldNames` (`{ key?, label?, children?, disabled? }`) | - | Maps `key`, `label`, `children`, and `disabled` to custom option record keys. |
| `value` | `NavMenuKey \| null` | - | Controlled selected leaf option key. |
| `defaultValue` | `NavMenuKey \| null` | `null` | Initial uncontrolled selected leaf option key. |
| `expandedKeys` | `NavMenuKey[]` | - | Controlled expanded branch keys, managed independently of selection. |
| `defaultExpandedKeys` | `NavMenuKey[]` | `[]` | Initial uncontrolled expanded branch keys. |
| `defaultExpandAll` | `boolean` | `false` | Expands all expandable branches on initial mount. |
| `autoExpandSelected` | `boolean` | `true` | Automatically expands ancestor branches along the selected option path. |
| `accordion` | `boolean` | `false` | Restricts sibling branches so only one branch stays expanded at a time. |
| `responsive` | `boolean` | `true` | Collects excess horizontal items under an overflow entry when space is constrained. |
| `overflowLabel` | `string` | - | Custom label displayed on the horizontal overflow entry. |
| `collapsed` | `boolean` | - | Controlled vertical collapse state; follows an enclosing `Layout.Sider` automatically when omitted. |
| `defaultCollapsed` | `boolean` | `false` | Initial uncontrolled vertical collapse state. |
| `indent` | `number` | `24` | Per-level indentation in pixels for vertical nested options. |
| `rootIndent` | `number` | `12` | Base horizontal padding in pixels for root-level vertical nodes. |
| `collapsedWidth` | `number` | `56` | Width in pixels when vertically collapsed. |
| `iconSize` | `number` | `20` | Icon size in pixels. |
| `nodeProps` | `(context: NavMenuRenderContext) => HTMLAttributes<HTMLDivElement>` | - | Supplies custom DOM attributes for each option node from `{ option, active, expanded, level }`. |
| `popupContainer` | `PopupContainer` (`string \| HTMLElement \| false`) | - | Default portal mount target for collapsed/horizontal submenus and child item popups. |
| `popupClass` | `string` | - | Additional class name applied to floating submenu panels. |

### NavMenu Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Renders `NavMenu.Item` (`NavMenuItem`) business entries. |
| `renderLabel` | `(context: NavMenuRenderContext) => ReactNode` | Customizes option labels from `{ option, active, expanded, level }`. |
| `renderIcon` | `(context: NavMenuRenderContext) => ReactNode` | Customizes option icons from `{ option, active, expanded, level }`. |
| `renderExtra` | `(context: NavMenuRenderContext) => ReactNode` | Customizes option trailing extra content from `{ option, active, expanded, level }`. |

### NavMenu Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onActiveItemChange` | `(key: NavMenuKey \| null) => void` | Fires when the active `NavMenu.Item` business entry changes. |
| `onValueChange` | `(key: NavMenuKey) => void` | Fires when the selected leaf option key changes. |
| `onSelect` | `(key: NavMenuKey, option: NavMenuOption, event: Event) => void` | Fires when an option is selected, receiving its key, original option record, and event. |
| `onExpandedKeysChange` | `(keys: NavMenuKey[]) => void` | Fires when the expanded branch keys change. |
| `onCollapsedChange` | `(collapsed: boolean) => void` | Fires when the vertical collapse state changes. |

### NavMenu Instance Methods

Access imperative controls via `ref` (`NavMenuInstance` / `NavMenuExposed`).

| Method | Signature | Description |
| --- | --- | --- |
| `close` | `() => void` | Closes any open floating submenu or business entry popup. |
| `setActiveItem` | `(key: NavMenuKey \| null) => void` | Imperatively updates the active `NavMenu.Item` business entry. |
| `resize` | `() => void` | Re-measures available width and updates horizontal overflow grouping. |
| `showOption` | `(key?: NavMenuKey \| null) => void` | Opens ancestor branches along the path to `key` so the option is visible. |
| `scrollTo` | `(key?: NavMenuKey \| null) => Promise<void>` | Opens the ancestor path and scrolls the target option into view with `nearest` alignment; only the latest active request performs scrolling. |
| `setCollapsed` | `(collapsed: boolean) => void` | Imperatively sets the vertical collapse state. |

### NavMenuItem Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `NavMenuKey` | - | Unique identity key linking the entry to `NavMenu` `activeItem`. |
| `value` | `NavMenuKey \| null` | - | Controlled selected option key inside the entry. |
| `defaultValue` | `NavMenuKey \| null` | `null` | Initial uncontrolled selected option key inside the entry. |
| `options` | `NavMenuOption[]` | `[]` | Option tree records rendered inside the entry's popup panel. |
| `fieldNames` | `NavMenuFieldNames` | - | Field mapping for `options` inside the entry. |
| `optionsMode` | `'vertical' \| 'horizontal'` | `'vertical'` | Orientation of the option list inside the entry popup. |
| `open` | `boolean` | - | Controlled open state of the entry popup panel. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled open state of the entry popup panel. |
| `hideOnSelect` | `boolean` | `true` | Closes the entry popup automatically after an option is selected. |
| `highlight` | `boolean` | - | Applies visual emphasis to the entry trigger. |
| `disabled` | `boolean` | - | Disables the business entry (inherits `NavMenu` `disabled` when omitted). |
| `unmountOnClose` | `boolean` | `false` | Unmounts popup panel content on close (`false` retains panel content while closed). |
| `popupLayout` | `'dropdown' \| 'full-width' \| 'full-height' \| 'full'` | `'dropdown'` | Popup panel layout arrangement. |
| `placement` | `TriggerProps['placement']` | `'bottom-start'` | Popup placement relative to the entry trigger. |
| `trigger` | `TriggerProps['trigger']` | `'click'` | Interaction event(s) that open the entry popup. |
| `popupContainer` | `TriggerProps['popupContainer']` | - | Mount target for the entry popup (defaults to the enclosing `NavMenu` setting). |
| `popupClass` | `string` | - | Additional class name applied to the entry popup. |
| `popupStyle` | `CSSProperties` | - | Inline styles applied to the entry popup. |

### NavMenuItem Render Props

`NavMenuItemSlotContext` provides `{ value, selectedOption, active, open, select, close }` to custom slot functions.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `label` | `ReactNode \| ((context: NavMenuRenderContext) => ReactNode)` | Entry trigger label used when `children` is omitted. |
| `children` | `ReactNode \| ((scope: NavMenuItemSlotContext) => ReactNode)` | Custom entry trigger content or render function. |
| `content` | `ReactNode \| ((scope: NavMenuItemSlotContext) => ReactNode)` | Custom business panel rendered inside the entry popup. |
| `renderOptionLabel` | `(context: NavMenuRenderContext) => ReactNode` | Customizes option labels inside the entry's `options` tree. |
| `renderOptionIcon` | `(context: NavMenuRenderContext) => ReactNode` | Customizes option icons inside the entry's `options` tree. |
| `renderOptionExtra` | `(context: NavMenuRenderContext) => ReactNode` | Customizes option trailing content inside the entry's `options` tree. |

### NavMenuItem Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(key: NavMenuKey \| null) => void` | Observes the proposed item value when selection changes. |
| `onSelect` | `(key: NavMenuKey \| null, option?: NavMenuOption, event?: Event) => void` | Fires on selection with the selected key, original option record when present, and event. |
| `onOpenChange` | `(open: boolean) => void` | Fires when entry popup visibility requests an update. |

### NavMenuItem Instance Methods

Access imperative entry controls via `ref` (`NavMenuItemInstance` / `NavMenuItemExposed`).

| Method | Signature | Description |
| --- | --- | --- |
| `select` | `(key: NavMenuKey \| null, event?: Event) => void` | Imperatively selects `key` (or `null`) and closes the popup when `hideOnSelect` is enabled. |
| `close` | `() => void` | Imperatively closes the entry popup panel. |
| `setOpen` | `(open: boolean) => void` | Imperatively sets the entry popup open state. |
