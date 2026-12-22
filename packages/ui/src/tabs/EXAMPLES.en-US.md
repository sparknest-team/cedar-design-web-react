Switch between related panels at the same hierarchy level; navigation and content share one declarative component API while theme variables adapt visual density across desktop and mobile.

## Basic examples

### Basic usage

Declare `CTabPane` items with `title` and a unique `name` inside `CTabs` to generate tab navigation and panels automatically.

<demo src="./__demos__/TabsDemo.en-US.tsx"></demo>

## Appearance and states

### Appearance Lab

Compare visual variants and sizes side by side with identical tab data to inspect combinations for peer content switching.

<demo src="./__demos__/Appearance.en-US.tsx"></demo>

## Appearance and direction

### Type

Switch visual style, control size, and layout axis through `variant`, `size`, and `orientation`.

<demo src="./__demos__/Variants.en-US.tsx"></demo>

### Position

Set horizontal or vertical layout with `orientation`, flip the active indicator side with `indicatorPosition`, or swap the declaration order of `CTabsNavs` and `CTabsItems` to place navigation on the opposite side of the content.

<demo src="./__demos__/Position.en-US.tsx"></demo>

### Icon Tabs

Attach icons to tabs via the `icon` prop, and combine with `itemVertical` to stack icons and labels vertically.

<demo src="./__demos__/Icons.en-US.tsx"></demo>

### No Padding

Adjust panel content padding with `itemStyle`, or style the navigation bar directly on `CTabsNavs`.

<demo src="./__demos__/Padding.en-US.tsx"></demo>

### Custom Style

Configure `itemClass`, `itemStyle`, `itemWrapperClass`, `itemWrapperStyle`, `tabClass`, and `tabStyle` on `CTabs` to customize panel wrappers, inner content containers, and tab items consistently.

<demo src="./__demos__/CustomStyle.en-US.tsx"></demo>

## Navigation and content composition

### Nav Content

When only tab navigation is needed, declare `CTabNav` items inside `CTabsNavs` without content panels. Arrow keys move focus while skipping disabled tabs, and `Enter` activates the focused tab.

<demo src="./__demos__/Navigation.en-US.tsx"></demo>

### Same Source

Compose `CTabsNavs`, `CTabNav`, `CTabsItems`, and `CTabItem` explicitly when navigation and panel containers need separate layout control.

<demo src="./__demos__/SameSource.en-US.tsx"></demo>

### Suffix

Extend the navigation bar with leading controls, trailing actions, and custom add icons via `prefix`, `suffix`, and `addIcon` on `CTabsNavs`.

<demo src="./__demos__/Suffix.en-US.tsx"></demo>

## Interaction and dynamic tabs

### Trigger

Set `trigger` to switch tabs on `click` or pointer `hover`; touch devices always activate on tap.

<demo src="./__demos__/Trigger.en-US.tsx"></demo>

### Lazy Load

Enable `lazyLoad` so panels mount only on first activation, and combine with `destroyOnHide` when hidden panels should unmount.

<demo src="./__demos__/LazyTabDrafts.en-US.tsx"></demo>

### Editable

Enable `editable` and `showAddButton` to support adding and closing tabs while managing tab state externally through `onAdd` and `onDelete`.

<demo src="./__demos__/EditableDeliveryTabs.en-US.tsx"></demo>
