## API

Import `Breadcrumb`, `BreadcrumbItem`, and their types from `@cedar-design/ui-react/breadcrumb`, and the stylesheet from `@cedar-design/ui-react/breadcrumb/style`.

### Breadcrumb Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `routes` | Array of route objects with `label`, `path`, and optional dropdown `children`. Alternatively supply `Breadcrumb.Item` children. The last item is marked as the current page (`aria-current="page"`) by default. | `BreadcrumbRoute[]` | - |
| `maxCount` | Maximum number of visible items (non-negative integer) before middle items collapse; `0` disables collapsing. | `number` | `0` |

### Breadcrumb Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `Breadcrumb.Item` (`BreadcrumbItem`) children when `routes` is not used. |
| `separator` | `ReactNode`, default `'/'` | Default separator rendered between items; individual items can override it. |
| `itemRender` | `(scope: { route: BreadcrumbRoute; routes: BreadcrumbRoute[]; paths: string[] }) => ReactNode` | Custom renderer for each route entry or link when `routes` is provided. |
| `moreIcon` | `(scope: BreadcrumbMoreIconSlotProps) => ReactNode` | Custom overflow icon renderer receiving `{ omittedItems, count, start, end }`. |

### Breadcrumb Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onSelect` | `(route: BreadcrumbRoute, event: MouseEvent<HTMLElement>) => void` | Fires when an option is chosen from a route dropdown; `route` carries the original `label` and `path`. |

### Breadcrumb Methods

`ref` (`BreadcrumbInstance`, `HTMLDivElement`) points to the root `div` element.

### BreadcrumbItem Props

Use `Breadcrumb.Item` or `BreadcrumbItem`. Giving an item with `href` a dropdown creates a separate split menu button beside the link.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `href` | Navigation URL; renders the item content as an anchor (`a`). | `string` | - |
| `index` | Overrides the item's zero-based position index within the trail. | `number` | - |
| `droplist` | Route options shown in the item's dropdown menu. | `BreadcrumbRoute[]` | - |
| `dropdownProps` | Props forwarded to the underlying dropdown `Menu`. | `Omit<MenuProps, 'children' \| 'content'>` | - |

### BreadcrumbItem Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content displayed inside the breadcrumb item. |
| `separator` | `ReactNode` | Custom separator overriding the parent `Breadcrumb` separator for this item. |
| `dropdownContent` | `ReactNode` | Custom dropdown menu content replacing `droplist`. |

### BreadcrumbItem Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onSelect` | `(route: BreadcrumbRoute, event: MouseEvent<HTMLElement>) => void` | Fires when an option is selected from this item's `droplist` menu. |
| `onClick` | `(event: MouseEvent<HTMLElement>) => void` | Fires when the breadcrumb item content (excluding the collapsed ellipsis item) is clicked. |

### BreadcrumbItem Methods

`ref` (`BreadcrumbItemInstance`, `HTMLElement`) points to the rendered `a`, `button`, or `div` element.

## Types

```ts
import {
  BreadcrumbItem,
  Breadcrumb,
  type BreadcrumbInstance,
  type BreadcrumbItemInstance,
  type BreadcrumbItemProps,
  type BreadcrumbMoreIconSlotProps,
  type BreadcrumbProps,
  type BreadcrumbRoute,
} from '@cedar-design/ui-react'
```

```ts
export type BreadcrumbInstance = HTMLDivElement
export type BreadcrumbItemInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                     | Default / condition                                 | Affected styles                          |
| -------------------------------------------- | --------------------------------------------------- | ---------------------------------------- |
| `--c-breadcrumb-background-color`            | `transparent`                                       | `background-color`                       |
| `--c-breadcrumb-background-color-hover`      | `var(--c-sys-color-fill-subtle)`                             | `background-color`                       |
| `--c-breadcrumb-dropdown-icon`               | `var(--c-sys-color-content-secondary)`                             | `color`                                  |
| `--c-breadcrumb-font-weight-active`          | `var(--c-sys-font-weight-regular)`                  | `font-weight`                            |
| `--c-breadcrumb-icon-color`                  | `var(--c-sys-color-content-tertiary)`                             | `color`                                  |
| `--c-breadcrumb-link-text-color`             | `var(--c-sys-color-content-brand)`                  | `color`                                  |
| `--c-breadcrumb-link-text-color-hover`       | `var(--c-sys-color-content-brand)`                  | `color`                                  |
| `--c-breadcrumb-margin-dropdown-icon-left`   | `var(--c-sys-space-2)`                              | `margin-inline-start`                    |
| `--c-breadcrumb-margin-separator-horizontal` | `var(--c-sys-space-2)`                              | `margin`                                 |
| `--c-breadcrumb-padding-text-horizontal`     | `var(--c-sys-space-4)`                              | `margin`, `margin-inline-end`, `padding` |
| `--c-breadcrumb-separator-color`             | `var(--c-sys-color-content-decorative)`                             | `color`                                  |
| `--c-breadcrumb-separator-font-size`         | `inherit`                                           | `font-size`                              |
| `--c-breadcrumb-separator-margin`            | `0 var(--c-breadcrumb-margin-separator-horizontal)` | `margin`                                 |
| `--c-breadcrumb-size-dropdown-icon`          | `var(--c-size-3)`                                   | `font-size`                              |
| `--c-breadcrumb-font-size`              | `var(--c-sys-font-size-md)`                         | `font-size`                              |
| `--c-breadcrumb-size-text-height`            | `var(--c-size-6)`                                   | `line-height`                            |
| `--c-breadcrumb-text-border-radius-hover`    | `var(--c-sys-radius-sm)`                            | `border-radius`                          |
| `--c-breadcrumb-text-color`                  | `var(--c-sys-color-content-secondary)`                             | `color`                                  |
| `--c-breadcrumb-text-color-active`           | `var(--c-sys-color-content-primary)`                             | `color`                                  |
| `--c-breadcrumb-touch-target-size`           | `44px`                                              | `min-height`, `min-width`                |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-breadcrumb-icon-color: var(--c-sys-color-content-tertiary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
