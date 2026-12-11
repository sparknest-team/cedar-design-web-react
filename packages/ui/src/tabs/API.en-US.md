## Tabs API

Import `Tabs`, `TabPane`, `TabNav`, `TabsNavs`, `TabItem`, `TabsItems`, and their types from `@cedar-design/ui-react/tabs` (subcomponents are also attached as `Tabs.TabPane`, `Tabs.TabNav`, `Tabs.TabsNavs`, `Tabs.TabItem`, and `Tabs.TabsItems`). The stylesheet is `@cedar-design/ui-react/tabs/style`.

A disabled surrounding native `fieldset` prevents tab activation and editing, and discards any touch swipe that ends while disabled.

### Tabs Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `TabsName` | `-` | Controlled active tab identifier (`TabsName = string \| number`). |
| `defaultValue` | `TabsName` | `-` | Initial active tab identifier in uncontrolled mode. |
| `variant` | `'line' \| 'card' \| 'outline' \| 'plain' \| 'capsule' \| 'enclosed'` | `'line'` | Visual style variant of the tabs. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `-` | Tab size; inherits from global configuration when omitted. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout axis of the tab list. |
| `indicatorPosition` | `'normal' \| 'reverse'` | `'normal'` | Edge placement of the active indicator. |
| `activationMode` | `'automatic' \| 'manual'` | `'automatic'` | Keyboard focus activation mode. `automatic` selects a tab as soon as keyboard focus reaches it; `manual` moves focus without selecting until activated. Applications can call `preventDefault()` on tab key events to cancel default handling. |
| `trigger` | `'click' \| 'hover'` | `'click'` | Pointer interaction that switches tabs (`click` or `hover`). |
| `tabListAriaLabel` | `string` | `-` | Accessible name (`aria-label`) for the `tablist` element when its purpose needs a label. |
| `justify` | `boolean` | `false` | Distributes tabs evenly across available space. |
| `scrollPosition` | `'auto' \| 'start' \| 'center' \| 'end' \| number` | `'auto'` | Scroll alignment for the active tab inside a scrollable header; also accepts a finite numeric pixel offset. |
| `scrollButtons` | `boolean \| 'auto'` | `'auto'` | Controls navigation scroll buttons; `'auto'` displays them when tabs overflow. |
| `editable` | `boolean` | `false` | Enables tab closing and editing; the owner updates its tab list in response to `onDelete` and `onAdd`. |
| `showAddButton` | `boolean` | `false` | Displays the add-tab action button in the navigation bar. |
| `autoSwitch` | `boolean` | `false` | Selects the last enabled tab automatically after processing the `onAdd` event. |
| `lazyLoad` | `boolean` | `false` | Defers mounting panel content until the tab first becomes active. |
| `destroyOnHide` | `boolean` | `false` | Unmounts inactive panel content when hidden. |
| `hideContent` | `boolean` | `false` | Hides the panel content area altogether. |
| `animation` | `boolean` | `false` | Enables panel transition animations. |
| `swipeable` | `boolean` | `false` | Enables horizontal touch swipes on panels; a swipe completed by the starting finger selects the next enabled tab in that direction. |
| `itemClass` | `string` | `-` | Class name applied to each tab panel item. |
| `itemStyle` | `CSSProperties` | `-` | Inline style applied to each tab panel item. |
| `itemWrapperClass` | `string` | `-` | Class name applied to the panel container wrapper. |
| `itemWrapperStyle` | `CSSProperties` | `-` | Inline style applied to the panel container wrapper. |
| `tabClass` | `string` | `-` | Class name applied to each tab navigation item. |
| `tabStyle` | `CSSProperties` | `-` | Inline style applied to each tab navigation item. |

### Tabs Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `TabPane` declarations, or `TabsNavs` and `TabsItems` in a split layout. |

### Tabs Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(name: TabsName) => void` | Reports the proposed tab name first when a tab switch is requested. |
| `onChange` | `(name: TabsName) => void` | Called after `onValueChange` when the selected tab changes. |
| `onTabClick` | `(name: TabsName, event: Event) => void` | Called when a tab is clicked, supplying the tab name and native event. |
| `onAdd` | `(event: Event) => void` | Called when the add button is activated. |
| `onDelete` | `(name: TabsName, event: Event) => void` | Called when a closable tab's delete control is activated. |

### Tabs Ref

`ref` (`TabsInstance`, i.e., `HTMLDivElement`) forwards the root `Tabs` element.

### TabPane Props

`TabPane` (`Tabs.TabPane`) declares a tab navigation item and its panel together.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `TabsName` | `-` | Required unique identifier for the tab and panel. |
| `disabled` | `boolean` | `false` | Disables selecting or closing this tab. |
| `closable` | `boolean` | `true` | Allows closing this tab when `editable` is enabled on `Tabs`. |
| `itemVertical` | `boolean` | `false` | Stacks the tab icon and title vertically. |
| `lazyLoad` | `boolean` | `-` | Overrides `lazyLoad` from `Tabs` for this panel. |
| `destroyOnHide` | `boolean` | `-` | Overrides `destroyOnHide` from `Tabs` for this panel. |

### TabPane Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Tab header label content. |
| `icon` | `ReactNode` | Leading icon inside the tab header. |
| `children` | `ReactNode` | Panel body content. |

### TabPane Ref

`ref` (`TabPaneInstance`, i.e., `HTMLDivElement`) forwards the panel root DOM element.

### TabNav Props

In a split layout, pair `TabNav` (`Tabs.TabNav`) and `TabItem` (`Tabs.TabItem`) using matching `name` values.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `TabsName` | `-` | Required identifier matching the corresponding `TabItem`. |
| `disabled` | `boolean` | `false` | Disables this tab navigation item. |
| `closable` | `boolean` | `true` | Shows the close control when `editable` is enabled on `Tabs`. |
| `itemVertical` | `boolean` | `false` | Stacks the icon and title vertically. |

### TabNav Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Tab title content. |
| `icon` | `ReactNode` | Tab icon content. |
| `children` | `ReactNode` | Custom tab content. |

### TabNav Ref

`ref` (`TabNavInstance`, i.e., `HTMLDivElement`) forwards the tab navigation item root element.

### TabItem Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `TabsName` | `-` | Required identifier matching the corresponding `TabNav`. |
| `lazyLoad` | `boolean` | `-` | Overrides `lazyLoad` from `Tabs` for this panel. |
| `destroyOnHide` | `boolean` | `-` | Overrides `destroyOnHide` from `Tabs` for this panel. |

### TabItem Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Panel content. |

### TabItem Ref

`ref` (`TabItemInstance`, i.e., `HTMLDivElement`) forwards the panel root element.

### TabsNavs Render Props

`TabsNavs` (`Tabs.TabsNavs`) groups split tab navigation items.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `TabNav` children. |
| `prefix` | `ReactNode` | Leading content placed before the tab list. |
| `suffix` | `ReactNode` | Trailing content placed after the tab list. |
| `addIcon` | `ReactNode` | Custom icon for the add-tab button. |

### TabsNavs Instance Methods

A `ref` on `TabsNavs` (`TabsNavsInstance` / `TabsNavsExpose`) exposes:

| Method | Signature | Description |
| --- | --- | --- |
| `resize` | `() => void` | Recomputes navigation scroll metrics and indicator positioning. |

### TabsItems Render Props

`TabsItems` (`Tabs.TabsItems`) groups split tab panels.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `TabItem` children. |

### TabsItems Ref

`ref` (`TabsItemsInstance`, i.e., `HTMLDivElement`) forwards the panels wrapper root element.
