## API

Import `Tabs`, `TabPane`, `TabNav`, `TabsNavs`, `TabItem`, `TabsItems`, and their types from `@cedar-design/ui-react/tabs` (subcomponents are also attached as `Tabs.TabPane`, `Tabs.TabNav`, `Tabs.TabsNavs`, `Tabs.TabItem`, and `Tabs.TabsItems`). The stylesheet is `@cedar-design/ui-react/tabs/style`.

A disabled surrounding native `fieldset` prevents tab activation and editing, and discards any touch swipe that ends while disabled.

### Tabs Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled active tab identifier (`TabsName = string \| number`). | `TabsName` | `-` |
| `defaultValue` | Initial active tab identifier in uncontrolled mode. | `TabsName` | `-` |
| `beforeChange` | Async pre-switch guard receiving `(name, previousName)`; while a returned `Promise` is pending, the root `.c-tabs` sets `aria-busy` and ignores duplicate requests to the same target (newer targets supersede older requests, and external `value` / `beforeChange` updates or unmount cancel pending work), aborting the switch without firing `onChange` when returning `false` or rejecting (ideal for unsaved-form confirmation or async permission checks). | `(name: TabsName, previousName: TabsName \| undefined) => boolean \| void \| Promise<boolean \| void>` | `-` |
| `variant` | Visual style variant of the tabs. | `'line' \| 'card' \| 'outline' \| 'plain' \| 'capsule' \| 'enclosed'` | `'line'` |
| `size` | Tab size; inherits from global configuration when omitted. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `-` |
| `orientation` | Layout axis of the tab list. | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `indicatorPosition` | Edge placement of the active indicator. | `'normal' \| 'reverse'` | `'normal'` |
| `activationMode` | Keyboard focus activation mode. `automatic` selects a tab as soon as keyboard focus reaches it; `manual` moves focus without selecting until activated. Applications can call `preventDefault()` on tab key events to cancel default handling. | `'automatic' \| 'manual'` | `'automatic'` |
| `trigger` | Pointer interaction that switches tabs (`click` or `hover`). | `'click' \| 'hover'` | `'click'` |
| `tabListAriaLabel` | Accessible name (`aria-label`) for the `tablist` element when its purpose needs a label. | `string` | `-` |
| `justify` | Distributes tabs evenly across available space. | `boolean` | `false` |
| `scrollPosition` | Scroll alignment for the active tab inside a scrollable header; also accepts a finite numeric pixel offset. | `'auto' \| 'start' \| 'center' \| 'end' \| number` | `'auto'` |
| `scrollButtons` | Controls navigation scroll buttons; `'auto'` displays them when tabs overflow. | `boolean \| 'auto'` | `'auto'` |
| `editable` | Enables tab closing and editing; the owner updates its tab list in response to `onDelete` and `onAdd`. | `boolean` | `false` |
| `showAddButton` | Displays the add-tab action button in the navigation bar. | `boolean` | `false` |
| `autoSwitch` | Selects the last enabled tab automatically after processing the `onAdd` event. | `boolean` | `false` |
| `lazyLoad` | Defers mounting panel content until the tab first becomes active. | `boolean` | `false` |
| `destroyOnHide` | Unmounts inactive panel content when hidden. | `boolean` | `false` |
| `hideContent` | Hides the panel content area altogether. | `boolean` | `false` |
| `animation` | Enables panel transition animations. | `boolean` | `false` |
| `swipeable` | Enables horizontal touch swipes on panels; a swipe completed by the starting finger selects the next enabled tab in that direction. | `boolean` | `false` |
| `flush` | Removes default panel content padding (can be overridden per panel). | `boolean` | `false` |
| `itemClass` | Class name applied to each tab panel item. | `string` | `-` |
| `itemStyle` | Inline style applied to each tab panel item. | `CSSProperties` | `-` |
| `itemWrapperClass` | Class name applied to the panel container wrapper. | `string` | `-` |
| `itemWrapperStyle` | Inline style applied to the panel container wrapper. | `CSSProperties` | `-` |
| `tabClass` | Class name applied to each tab navigation item. | `string` | `-` |
| `tabStyle` | Inline style applied to each tab navigation item. | `CSSProperties` | `-` |

### Tabs Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `TabPane` declarations, or `TabsNavs` and `TabsItems` in a split layout. |

### Tabs Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(name: TabsName) => void` | Pure post-switch notification called for state sync and lossless analytics (suppressed when `beforeChange` vetoes). |
| `onTabClick` | `(name: TabsName, event: Event) => void` | Called when a tab is clicked, supplying the tab name and native event. |
| `onAdd` | `(event: Event) => void` | Called when the add button is activated. |
| `onDelete` | `(name: TabsName, event: Event) => void` | Called when a closable tab's delete control is activated. |

### Tabs Methods

`ref` (`TabsInstance`, i.e., `HTMLDivElement`) forwards the root `Tabs` element.

### TabPane Props

`TabPane` (`Tabs.TabPane`) declares a tab navigation item and its panel together.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `name` | Required unique identifier for the tab and panel. | `TabsName` | `-` |
| `disabled` | Disables selecting or closing this tab. | `boolean` | `false` |
| `closable` | Allows closing this tab when `editable` is enabled on `Tabs`. | `boolean` | `true` |
| `itemVertical` | Stacks the tab icon and title vertically. | `boolean` | `false` |
| `lazyLoad` | Overrides `lazyLoad` from `Tabs` for this panel. | `boolean` | `-` |
| `destroyOnHide` | Overrides `destroyOnHide` from `Tabs` for this panel. | `boolean` | `-` |
| `flush` | Overrides `flush` from `Tabs` for this panel. | `boolean` | `-` |

### TabPane Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Tab header label content. |
| `icon` | `ReactNode` | Leading icon inside the tab header. |
| `children` | `ReactNode` | Panel body content. |

### TabPane Methods

`ref` (`TabPaneInstance`, i.e., `HTMLDivElement`) forwards the panel root DOM element.

### TabNav Props

In a split layout, pair `TabNav` (`Tabs.TabNav`) and `TabItem` (`Tabs.TabItem`) using matching `name` values.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `name` | Required identifier matching the corresponding `TabItem`. | `TabsName` | `-` |
| `disabled` | Disables this tab navigation item. | `boolean` | `false` |
| `closable` | Shows the close control when `editable` is enabled on `Tabs`. | `boolean` | `true` |
| `itemVertical` | Stacks the icon and title vertically. | `boolean` | `false` |

### TabNav Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Tab title content. |
| `icon` | `ReactNode` | Tab icon content. |
| `children` | `ReactNode` | Custom tab content. |

### TabNav Methods

`ref` (`TabNavInstance`, i.e., `HTMLDivElement`) forwards the tab navigation item root element.

### TabItem Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `name` | Required identifier matching the corresponding `TabNav`. | `TabsName` | `-` |
| `lazyLoad` | Overrides `lazyLoad` from `Tabs` for this panel. | `boolean` | `-` |
| `destroyOnHide` | Overrides `destroyOnHide` from `Tabs` for this panel. | `boolean` | `-` |
| `flush` | Overrides `flush` from `Tabs` for this panel. | `boolean` | `-` |

### TabItem Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Panel content. |

### TabItem Methods

`ref` (`TabItemInstance`, i.e., `HTMLDivElement`) forwards the panel root element.

### TabsNavs Slots

`TabsNavs` (`Tabs.TabsNavs`) groups split tab navigation items.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `TabNav` children. |
| `prefix` | `ReactNode` | Leading content placed before the tab list. |
| `suffix` | `ReactNode` | Trailing content placed after the tab list. |
| `addIcon` | `ReactNode` | Custom icon for the add-tab button. |

### TabsNavs Methods

A `ref` on `TabsNavs` (`TabsNavsInstance` / `TabsNavsExpose`) exposes:

| Method | Signature | Description |
| --- | --- | --- |
| `resize` | `() => void` | Recomputes navigation scroll metrics and indicator positioning. |

### TabsItems Slots

`TabsItems` (`Tabs.TabsItems`) groups split tab panels.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `TabItem` children. |

### TabsItems Methods

`ref` (`TabsItemsInstance`, i.e., `HTMLDivElement`) forwards the panels wrapper root element.

## Types

```ts
import {
  TabNav,
  TabItem,
  TabPane,
  TabsItems,
  TabsNavs,
  Tabs,
  type TabItemInstance,
  type TabItemProps,
  type TabItemSlots,
  type TabNavInstance,
  type TabNavProps,
  type TabNavSlots,
  type TabPaneInstance,
  type TabPaneProps,
  type TabPaneSlots,
  type TabsEmits,
  type TabsInstance,
  type TabsItemsInstance,
  type TabsItemsProps,
  type TabsItemsSlots,
  type TabsName,
  type TabsNavsExpose,
  type TabsNavsInstance,
  type TabsNavsProps,
  type TabsNavsSlots,
  type TabsProps,
  type TabsSlots,
  type TabsVariant,
} from '@cedar-design/ui-react'
```

```ts
export type TabsName = string | number
export type TabsVariant = "line" | "card" | "outline" | "plain" | "capsule" | "enclosed"
export type TabPaneSlots = TabNavSlots
export type TabItemSlots = TabsSlots
export type TabsItemsSlots = TabsSlots
export type TabsInstance = HTMLDivElement
export type TabNavInstance = HTMLDivElement
export type TabPaneInstance = HTMLDivElement
export type TabItemInstance = HTMLDivElement
export type TabsItemsInstance = HTMLDivElement
export type TabsNavsInstance = TabsNavsExpose
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                             | Default / condition                         | Affected styles                                     |
| ------------------------------------ | ------------------------------------------- | --------------------------------------------------- |
| `--c-tabs-active-font-weight`        | `var(--c-sys-font-weight-semibold)`         | `font-weight`                                       |
| `--c-tabs-active-shadow`             | `0 1px 3px rgba(0, 0, 0, 0.12)`             | `box-shadow`                                        |
| `--c-tabs-animation-duration`        | `var(--c-sys-motion-duration-standard)`     | `animation`                                         |
| `--c-tabs-background-color`          | `var(--c-sys-color-surface-default)`        | `background`                                        |
| `--c-tabs-border-color`              | `var(--c-sys-color-border-default)`         | `background`, `border-color`                        |
| `--c-tabs-border-width`              | `var(--c-sys-border-width)`                 | `border`, `bottom`, `height`, `margin-inline-start` |
| `--c-tabs-capsule-border-radius`     | `var(--c-sys-radius-pill)`                  | `border-radius`                                     |
| `--c-tabs-content-padding`           | `var(--c-sys-space-6)`                      | `padding-block`, `padding-inline-start`             |
| `--c-tabs-control-height`            | `var(--c-sys-control-height-xs)`            | `min-height`, `min-width`                           |
| `--c-tabs-focus-offset`              | `-3px`                                      | Component styling                                   |
| `--c-tabs-focus-width`               | `2px`                                       | Component styling                                   |
| `--c-tabs-group-padding`             | `var(--c-sys-space-2)`                      | `padding`                                           |
| `--c-tabs-header-padding`            | `var(--c-sys-space-5)`                      | `padding-inline`                                    |
| `--c-tabs-background-color-hover`    | `var(--c-sys-color-state-hover)`            | `background`                                        |
| `--c-tabs-icon-gap`                  | `var(--c-sys-space-3)`                      | `gap`                                               |
| `--c-tabs-indicator-border-radius`   | `1px`                                       | `border-radius`                                     |
| `--c-tabs-indicator-size`            | `2px`                                       | `height`, `width`                                   |
| `--c-tabs-muted-background-color`    | `var(--c-sys-color-surface-muted)`          | `background`                                        |
| `--c-tabs-nav-gap`                   | `var(--c-sys-space-2)`                      | `gap`                                               |
| `--c-tabs-border-radius`             | `var(--c-sys-radius-md)`                    | `border-radius`                                     |
| `--c-tabs-size-lg-tab-font-size`     | `var(--c-sys-font-size-lg)`                 | `font-size`                                         |
| `--c-tabs-size-lg-tab-height`        | `var(--c-sys-control-height-lg)`            | `min-height`                                        |
| `--c-tabs-size-lg-tab-padding`       | `10px var(--c-sys-space-7)`                 | `padding`                                           |
| `--c-tabs-size-md-tab-font-size`     | `var(--c-sys-font-size-md)`                 | `font-size`                                         |
| `--c-tabs-size-md-tab-height`        | `var(--c-sys-control-height-md)`            | `min-height`                                        |
| `--c-tabs-size-md-tab-padding`       | `var(--c-sys-space-4) var(--c-sys-space-6)` | `padding`                                           |
| `--c-tabs-size-sm-tab-font-size`     | `var(--c-sys-font-size-sm)`                 | `font-size`                                         |
| `--c-tabs-size-sm-tab-height`        | `var(--c-sys-control-height-sm)`            | `min-height`                                        |
| `--c-tabs-size-sm-tab-padding`       | `var(--c-sys-space-3) var(--c-sys-space-5)` | `padding`                                           |
| `--c-tabs-size-xl-tab-font-size`     | `var(--c-sys-font-size-xl)`                 | `font-size`                                         |
| `--c-tabs-size-xl-tab-height`        | `var(--c-sys-control-height-xl)`            | `min-height`                                        |
| `--c-tabs-size-xl-tab-padding`       | `var(--c-sys-space-5) var(--c-sys-space-8)` | `padding`                                           |
| `--c-tabs-size-xs-tab-font-size`     | `var(--c-sys-font-size-xs)`                 | `font-size`                                         |
| `--c-tabs-size-xs-tab-height`        | `var(--c-sys-control-height-xs)`            | `min-height`                                        |
| `--c-tabs-size-xs-tab-padding`       | `var(--c-sys-space-2) var(--c-sys-space-4)` | `padding`                                           |
| `--c-tabs-tab-gap`                   | `var(--c-sys-space-2)`                      | `gap`, `margin-inline-start`                        |
| `--c-tabs-title-text-color`          | `var(--c-sys-color-content-secondary)`      | `color`                                             |
| `--c-tabs-title-text-color-active`   | `var(--c-sys-color-content-accent)`         | `background`, `color`                               |
| `--c-tabs-title-text-color-disabled` | `var(--c-sys-color-content-disabled)`       | `color`                                             |
| `--c-tabs-touch-target`              | `var(--c-sys-control-touch-target)`         | `min-height`, `min-width`                           |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-tabs-background-color: var(--c-sys-color-surface-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
