Breadcrumbs provide secondary navigation that shows the current page's location within a hierarchy and lets users navigate upward as needed.

The current location (final item) uses the primary text color without extra bold weight and exposes `aria-current="page"`. Plain text items have no click feedback; links with `href`, actions with `onClick`, and dropdown triggers display brand color, pointer cursor, hover/active feedback, and keyboard focus outlines. `onClick` actions support Enter and Space. The final item stays plain text by default unless an explicit link or action is provided.

On touch devices, interactive items maintain at least a 44 × 44px touch target. The default ellipsis icon is informational only; to reveal hidden paths, render a focusable button wrapped in a Tooltip via `moreIcon`. Default navigation landmark and ellipsis accessible names follow the active locale, and `aria-label` on the root customizes the landmark name.

## Basic examples

### Basic usage

Compose the hierarchy manually with `CBreadcrumb` and `CBreadcrumb.Item`. The final item automatically exposes `aria-current="page"`.

<demo src="./__demos__/BreadcrumbBasic.en-US.tsx"></demo>

## Content and presentation

### Routes

Generate the hierarchy from `routes` data. Preceding levels render links by default while the final level stays plain text; use `itemRender` to customize rendering and link destinations.

<demo src="./__demos__/BreadcrumbRoutes.en-US.tsx"></demo>

### Droplist

Configure dropdown menus via `children` in `routes`, or `droplist` and `dropdownContent` on individual items. Selecting a built-in dropdown item triggers `onSelect(route, event)`.

<demo src="./__demos__/BreadcrumbDemo.en-US.tsx"></demo>

### Max Count

Limit visible breadcrumb items with `maxCount` so overflow collapses into an ellipsis, and customize focusable hidden-path hints with `moreIcon`.

<demo src="./__demos__/BreadcrumbMaxCount.en-US.tsx"></demo>

### Link

Compare plain text, `href` links, and `onClick` actions. The status below displays the selected item; the final item stays plain text by default and omitted ellipsis items do not trigger `onClick`.

<demo src="./__demos__/BreadcrumbLinks.en-US.tsx"></demo>

## Customization and slots

### Custom Split

Set separators for the whole trail or individual items via `separator` (accepting text, numbers, or React nodes), with item-level separators taking precedence.

<demo src="./__demos__/BreadcrumbSeparator.en-US.tsx"></demo>

### Custom Icon

Use custom icons inside item content for Home or leading indicators. For `routes` items with `children`, the parent link stays intact alongside a separate dropdown button.

<demo src="./__demos__/BreadcrumbIcon.en-US.tsx"></demo>
