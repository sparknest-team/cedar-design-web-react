## API

Import `NavMenu`, `NavMenuItem`, `NavMenuProps`, and `NavMenuInstance` from `@cedar-design/ui-react/nav-menu`. The stylesheet is `@cedar-design/ui-react/nav-menu/style`.

Retained `NavMenu` and `NavMenuItem` handles always read the latest committed props. Calls made while an instance is hidden by React `Activity` or after unmounting have no effect.

### NavMenu Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `activeItem` | Controls which `NavMenu.Item` business entry is active. This state is independent from an entry's selected option and its open panel. | `NavMenuKey \| null` | - |
| `defaultActiveItem` | Initial uncontrolled active business entry key. | `NavMenuKey \| null` | `null` |
| `mode` | Layout orientation of the navigation menu. | `'vertical' \| 'horizontal'` | `'vertical'` |
| `size` | Size token applied to menu items and business entries. | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` |
| `disabled` | Disables the navigation menu and its child entries. | `boolean` | `false` |
| `options` | Tree option records (`'item'`, `'group'`, or `'divider'`). | `NavMenuOption[]` | `[]` |
| `fieldNames` | Maps `key`, `label`, `children`, and `disabled` to custom option record keys. | `NavMenuFieldNames` (`{ key?, label?, children?, disabled? }`) | - |
| `value` | Controlled selected leaf option key. | `NavMenuKey \| null` | - |
| `defaultValue` | Initial uncontrolled selected leaf option key. | `NavMenuKey \| null` | `null` |
| `expandedKeys` | Controlled expanded branch keys, managed independently of selection. | `NavMenuKey[]` | - |
| `defaultExpandedKeys` | Initial uncontrolled expanded branch keys. | `NavMenuKey[]` | `[]` |
| `defaultExpandAll` | Expands all expandable branches on initial mount. | `boolean` | `false` |
| `autoExpandSelected` | Automatically expands ancestor branches along the selected option path. | `boolean` | `true` |
| `accordion` | Restricts sibling branches so only one branch stays expanded at a time. | `boolean` | `false` |
| `responsive` | Collects excess horizontal items under an overflow entry when space is constrained. | `boolean` | `true` |
| `overflowLabel` | Custom label displayed on the horizontal overflow entry. | `string` | - |
| `collapsed` | Controlled vertical collapse state; follows an enclosing `Layout.Sider` automatically when omitted. | `boolean` | - |
| `defaultCollapsed` | Initial uncontrolled vertical collapse state. | `boolean` | `false` |
| `indent` | Per-level indentation in pixels for vertical nested options. | `number` | `24` |
| `rootIndent` | Base horizontal padding in pixels for root-level vertical nodes. | `number` | `12` |
| `collapsedWidth` | Width in pixels when vertically collapsed. | `number` | `56` |
| `iconSize` | Icon size in pixels. | `number` | `20` |
| `nodeProps` | Supplies custom DOM attributes for each option node from `{ option, active, expanded, level }`. | `(context: { option: NavMenuOption; active: boolean; expanded: boolean; level: number }) => HTMLAttributes<HTMLDivElement>` | - |
| `popupContainer` | Default portal mount target for collapsed/horizontal submenus and child item popups. | `PopupContainer` (`string \| HTMLElement \| false`) | - |
| `popupClass` | Additional class name applied to floating submenu panels. | `string` | - |

### NavMenu Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Renders `NavMenu.Item` (`NavMenuItem`) business entries. |
| `renderLabel` | `(context: { option: NavMenuOption; active: boolean; expanded: boolean; level: number }) => ReactNode` | Customizes option labels from `{ option, active, expanded, level }`. |
| `renderIcon` | `(context: { option: NavMenuOption; active: boolean; expanded: boolean; level: number }) => ReactNode` | Customizes option icons from `{ option, active, expanded, level }`. |
| `renderExtra` | `(context: { option: NavMenuOption; active: boolean; expanded: boolean; level: number }) => ReactNode` | Customizes option trailing extra content from `{ option, active, expanded, level }`. |

### NavMenu Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onActiveItemChange` | `(key: NavMenuKey \| null) => void` | Fires when the active `NavMenu.Item` business entry changes. |
| `onChange` | `(key: NavMenuKey) => void` | Fires when the selected leaf option key changes. |
| `onSelect` | `(key: NavMenuKey, option: NavMenuOption, event: Event) => void` | Fires when an option is selected, receiving its key, original option record, and event. |
| `onExpandedKeysChange` | `(keys: NavMenuKey[]) => void` | Fires when the expanded branch keys change. |
| `onCollapsedChange` | `(collapsed: boolean) => void` | Fires when the vertical collapse state changes. |

### NavMenu Methods

Access imperative controls via `ref` (`NavMenuInstance` / `NavMenuExpose`).

| Method | Signature | Description |
| --- | --- | --- |
| `close` | `() => void` | Closes any open floating submenu or business entry popup. |
| `setActiveItem` | `(key: NavMenuKey \| null) => void` | Imperatively updates the active `NavMenu.Item` business entry. |
| `resize` | `() => void` | Re-measures available width and updates horizontal overflow grouping. |
| `showOption` | `(key?: NavMenuKey \| null) => void` | Opens ancestor branches along the path to `key` so the option is visible. |
| `scrollTo` | `(key?: NavMenuKey \| null) => Promise<void>` | Opens the ancestor path and scrolls the target option into view with `nearest` alignment; only the latest active request performs scrolling. |
| `setCollapsed` | `(collapsed: boolean) => void` | Imperatively sets the vertical collapse state. |

### NavMenuItem Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `name` | Unique identity key linking the entry to `NavMenu` `activeItem`. | `NavMenuKey` | - |
| `value` | Controlled selected option key inside the entry. | `NavMenuKey \| null` | - |
| `defaultValue` | Initial uncontrolled selected option key inside the entry. | `NavMenuKey \| null` | `null` |
| `options` | Option tree records rendered inside the entry's popup panel. | `NavMenuOption[]` | `[]` |
| `fieldNames` | Field mapping for `options` inside the entry. | `NavMenuFieldNames` | - |
| `optionsMode` | Orientation of the option list inside the entry popup. | `'vertical' \| 'horizontal'` | `'vertical'` |
| `open` | Controlled open state of the entry popup panel. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled open state of the entry popup panel. | `boolean` | `false` |
| `hideOnSelect` | Closes the entry popup automatically after an option is selected. | `boolean` | `true` |
| `highlight` | Applies visual emphasis to the entry trigger. | `boolean` | - |
| `disabled` | Disables the business entry (inherits `NavMenu` `disabled` when omitted). | `boolean` | - |
| `unmountOnClose` | Unmounts popup panel content on close (`false` retains panel content while closed). | `boolean` | `false` |
| `popupLayout` | Popup panel layout arrangement. | `'dropdown' \| 'full-width' \| 'full-height' \| 'full'` | `'dropdown'` |
| `placement` | Popup placement relative to the entry trigger. | `TriggerProps['placement']` | `'bottom-start'` |
| `trigger` | Interaction event(s) that open the entry popup. | `TriggerProps['trigger']` | `'click'` |
| `popupContainer` | Mount target for the entry popup (defaults to the enclosing `NavMenu` setting). | `TriggerProps['popupContainer']` | - |
| `popupClass` | Additional class name applied to the entry popup. | `string` | - |
| `popupStyle` | Inline styles applied to the entry popup. | `CSSProperties` | - |

### NavMenuItem Slots

`NavMenuItemSlotProps` provides `{ value, selectedOption, active, open, select, close }` to custom slot functions.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `label` | `ReactNode \| ((context: { option: NavMenuOption; active: boolean; expanded: boolean; level: number }) => ReactNode)` | Entry trigger label used when `children` is omitted. |
| `children` | `ReactNode \| ((scope: NavMenuItemSlotProps) => ReactNode)` | Custom entry trigger content or render function. |
| `content` | `ReactNode \| ((scope: NavMenuItemSlotProps) => ReactNode)` | Custom business panel rendered inside the entry popup. |
| `renderOptionLabel` | `(context: { option: NavMenuOption; active: boolean; expanded: boolean; level: number }) => ReactNode` | Customizes option labels inside the entry's `options` tree. |
| `renderOptionIcon` | `(context: { option: NavMenuOption; active: boolean; expanded: boolean; level: number }) => ReactNode` | Customizes option icons inside the entry's `options` tree. |
| `renderOptionExtra` | `(context: { option: NavMenuOption; active: boolean; expanded: boolean; level: number }) => ReactNode` | Customizes option trailing content inside the entry's `options` tree. |

### NavMenuItem Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(key: NavMenuKey \| null) => void` | Observes the proposed item value when selection changes. |
| `onSelect` | `(key: NavMenuKey \| null, option?: NavMenuOption, event?: Event) => void` | Fires on selection with the selected key, original option record when present, and event. |
| `onOpenChange` | `(open: boolean) => void` | Fires when entry popup visibility requests an update. |

### NavMenuItem Methods

Access imperative entry controls via `ref` (`NavMenuItemInstance` / `NavMenuItemExpose`).

| Method | Signature | Description |
| --- | --- | --- |
| `select` | `(key: NavMenuKey \| null, event?: Event) => void` | Imperatively selects `key` (or `null`) and closes the popup when `hideOnSelect` is enabled. |
| `close` | `() => void` | Imperatively closes the entry popup panel. |
| `setOpen` | `(open: boolean) => void` | Imperatively sets the entry popup open state. |

## Types

```ts
import {
  NavMenu,
  NavMenuItem,
  type NavMenuContent,
  type NavMenuExpose,
  type NavMenuFieldNames,
  type NavMenuInstance,
  type NavMenuItemExpose,
  type NavMenuItemInstance,
  type NavMenuItemProps,
  type NavMenuItemSlotProps,
  type NavMenuKey,
  type NavMenuOption,
  type NavMenuProps,
} from '@cedar-design/ui-react'
```

Ordinary menu items (`type: 'item'` or omitted `type`) require unique, stable `key` values (resolved through `fieldNames` when configured; numeric `0` is valid). `'group'` and `'divider'` entries may omit `key`, though explicit keys are recommended when items reorder dynamically; duplicate keys or missing keys on ordinary items throw an error to prevent ambiguous selection paths. Nodes with `show: false` and their subtrees are omitted from rendering, and disabled branches propagate disabled state to descendants. Branch items with `children` toggle expansion, whereas leaf items commit selection.

## Reading direction and keyboard interaction

`NavMenu` inherits an explicit `dir` prop or the nearest DOM `dir` ancestor and reacts dynamically to runtime direction updates. In `mode="horizontal"`, `ArrowLeft` and `ArrowRight` move focus along the reading direction, while vertical `ArrowUp` and `ArrowDown` navigation never reverses. Under RTL, `ArrowLeft` expands or enters a submenu and `ArrowRight` collapses or returns to the parent item (LTR uses the opposite mapping); `Escape` closes the open floating panel and restores focus to its trigger.

Nested floating submenus for data-driven `options` prefer opening toward the inline-end side and flip automatically when space is constrained, inheriting their source scope. Explicit physical `placement` values on `NavMenu.Item` (`NavMenuItem`) retain their physical left/right meaning. Changing reading direction does not alter the active selection or clear filter state.

## CSS Variables

The menu and its submenus share theme variables. `--c-nav-menu-light-background-color` controls the background and `--c-nav-menu-light-item-background-color-hover` controls hover backgrounds; use the corresponding variables below for selected and disabled states. Variables whose names contain `light` apply in both light and dark themes. Use ThemeProvider to theme a local menu and its popups.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                            | Default / condition                 | Affected styles             |
| --------------------------------------------------- | ----------------------------------- | --------------------------- |
| `--c-nav-menu-arrow-size`                           | `12px`                              | `width`                     |
| `--c-nav-menu-border-radius`                        | `var(--c-sys-radius-sm)`            | `border-radius`             |
| `--c-nav-menu-content-gap`                          | `8px`                               | `gap`, `margin`, `padding`  |
| `--c-nav-menu-content-padding`                      | `12px`                              | `padding`                   |
| `--c-nav-menu-divider-color`                        | `var(--c-sys-color-border-default)`           | `background`, `border`      |
| `--c-nav-menu-divider-width`                        | `1px`                               | `border`, `height`, `width` |
| `--c-nav-menu-focus-offset`                         | `-2px`                              | `outline-offset`            |
| `--c-nav-menu-focus-width`                          | `2px`                               | Component styling           |
| `--c-nav-menu-font-size`                            | `var(--c-sys-font-size-md)`         | `font-size`                 |
| `--c-nav-menu-icon-size`                            | `20px`                              | `font-size`                 |
| `--c-nav-menu-light-background-color`               | `var(--c-sys-color-surface-default)`               | `background`                |
| `--c-nav-menu-light-item-background-color-hover`    | `var(--c-sys-color-fill-subtle)`             | `background`                |
| `--c-nav-menu-light-item-background-color-selected` | `var(--c-sys-color-fill-subtle)`             | `background`                |
| `--c-nav-menu-light-item-text-color`                | `var(--c-sys-color-content-secondary)`             | `color`                     |
| `--c-nav-menu-light-item-text-color-disabled`       | `var(--c-sys-color-content-decorative)`             | `color`                     |
| `--c-nav-menu-light-item-text-color-selected`       | `var(--c-sys-color-action-primary)` | `color`                     |
| `--c-nav-menu-motion-duration`                      | `150ms`                             | `transition`                |
| `--c-nav-menu-panel-width`                          | `min(400px, 100vw)`                 | Component styling           |
| `--c-nav-menu-popup-max-height`                     | `320px`                             | `max-height`                |
| `--c-nav-menu-popup-min-width`                      | `180px`                             | `min-width`                 |
| `--c-nav-menu-popup-shadow`                         | `0 6px 24px rgba(0, 0, 0, 0.12)`    | `box-shadow`                |
| `--c-nav-menu-row-height`                           | `40px`                              | `min-height`                |
| `--c-nav-menu-row-height-lg`                        | `48px`                              | `min-height`                |
| `--c-nav-menu-row-height-sm`                        | `32px`                              | `min-height`                |
| `--c-nav-menu-row-height-xl`                        | `56px`                              | `min-height`                |
| `--c-nav-menu-row-height-xs`                        | `28px`                              | `min-height`                |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-nav-menu-arrow-size: 12px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
