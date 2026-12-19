## Breadcrumb API

Import `Breadcrumb`, `BreadcrumbItem`, and their types from `@cedar-design/ui-react/breadcrumb`, and the stylesheet from `@cedar-design/ui-react/breadcrumb/style`.

### Breadcrumb Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `routes` | `BreadcrumbRoute[]` | - | Array of route objects with `label`, `path`, and optional dropdown `children`. Alternatively supply `Breadcrumb.Item` children. The last item is marked as the current page (`aria-current="page"`) by default. |
| `maxCount` | `number` | `0` | Maximum number of visible items (non-negative integer) before middle items collapse; `0` disables collapsing. |

### Breadcrumb Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `Breadcrumb.Item` (`BreadcrumbItem`) children when `routes` is not used. |
| `separator` | `ReactNode`, default `'/'` | Default separator rendered between items; individual items can override it. |
| `itemRender` | `(scope: { route: BreadcrumbRoute; routes: BreadcrumbRoute[]; paths: string[] }) => ReactNode` | Custom renderer for each route entry or link when `routes` is provided. |
| `moreIcon` | `(scope: BreadcrumbMoreIconSlotProps) => ReactNode` | Custom overflow icon renderer receiving `{ omittedItems, count, start, end }`. |

### Breadcrumb Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onSelect` | `(route: BreadcrumbRoute, event: MouseEvent<HTMLElement>) => void` | Fires when an option is chosen from a route dropdown; `route` carries the original `label` and `path`. |

### Breadcrumb Ref

`ref` (`BreadcrumbInstance`, `HTMLDivElement`) points to the root `div` element.

### BreadcrumbItem Props

Use `Breadcrumb.Item` or `BreadcrumbItem`. Giving an item with `href` a dropdown creates a separate split menu button beside the link.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | - | Navigation URL; renders the item content as an anchor (`a`). |
| `index` | `number` | - | Overrides the item's zero-based position index within the trail. |
| `droplist` | `BreadcrumbRoute[]` | - | Route options shown in the item's dropdown menu. |
| `dropdownProps` | `Omit<MenuProps, 'children' \| 'content'>` | - | Props forwarded to the underlying dropdown `Menu`. |

### BreadcrumbItem Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content displayed inside the breadcrumb item. |
| `separator` | `ReactNode` | Custom separator overriding the parent `Breadcrumb` separator for this item. |
| `dropdownContent` | `ReactNode` | Custom dropdown menu content replacing `droplist`. |

### BreadcrumbItem Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onSelect` | `(route: BreadcrumbRoute, event: MouseEvent<HTMLElement>) => void` | Fires when an option is selected from this item's `droplist` menu. |
| `onClick` | `(event: MouseEvent<HTMLElement>) => void` | Fires when the breadcrumb item content (excluding the collapsed ellipsis item) is clicked. |

### BreadcrumbItem Ref

`ref` (`BreadcrumbItemInstance`, `HTMLElement`) points to the rendered `a`, `button`, or `div` element.
