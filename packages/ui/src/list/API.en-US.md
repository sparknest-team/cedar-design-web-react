## API

Import `List`, `ListItem`, and virtual list types from `@cedar-design/ui-react/list`, and the stylesheet from `@cedar-design/ui-react/list/style`.

### List Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `data` | Data array rendered via `renderItem`; explicit `children` take precedence when supplied. | `readonly T[]` | - |
| `size` | List row density size. | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `bordered` | Toggles the outer border around the list. | `boolean` | `true` |
| `split` | Toggles dividers between list rows. | `boolean` | `true` |
| `loading` | Displays loading feedback and marks the list busy. | `boolean` | `false` |
| `maxHeight` | Constrains the maximum scrollable height (`0` leaves height unconstrained). | `number \| string` | `0` |
| `scrollbar` | Customizes the scrollbar, or passes `false` to use native browser scrolling. | `boolean \| ListScrollbarProps` | `true` |
| `virtualListProps` | Enables the virtual viewport for `data` rows; options include `height`, `estimatedSize`, `fixedSize`, `threshold`, `buffer`, `itemKey`, and `component`. Supply stable item keys when rows can reorder. | `ListVirtualListProps<T>` | - |

### List Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `List.Item` (`ListItem`) children; takes precedence over `data` and `renderItem`. |
| `renderItem` | `(scope: { item: T; index: number }) => ReactNode` | Renders each row from `data`. |
| `header` | `ReactNode` | Custom list header content. |
| `footer` | `ReactNode` | Custom list footer content. |
| `empty` | `ReactNode` | Custom empty-state content when the list has no items. |

### List Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onScroll` | `(event: Event) => void` | Receives native scroll events from the list viewport. |

### List Methods

Access virtual viewport scrolling via `ref` (`ListInstance` / `ListExpose`).

| Method | Signature | Description |
| --- | --- | --- |
| `scrollIntoView` | `(options: { index?: number; key?: string \| number; align?: 'top' \| 'bottom' \| 'auto' }) => void` | Scrolls a `data` row into view by `index` or `key` when `virtualListProps` is enabled. Offscreen rows are first located by estimate, then aligned to their actual DOM position once mounted. |

### ListItem Slots

Use `List.Item` or `ListItem` to render individual list rows (`role="listitem"`).

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Main row content. |
| `prefix` | `ReactNode` | Leading content placed before the main body. |
| `suffix` | `ReactNode` | Trailing content placed after the main body. |

### ListItem Methods

`ref` (`ListItemInstance`, `HTMLDivElement`) points to the row `div` element.

## Types

```ts
import {
  ListItem,
  List,
  type ListEmits,
  type ListExpose,
  type ListInstance,
  type ListItemInstance,
  type ListItemProps,
  type ListProps,
  type ListScrollbarProps,
  type ListScrollOptions,
  type ListSize,
  type ListSlots,
  type ListVirtualListProps,
} from '@cedar-design/ui-react'
```

```ts
export type ListSize = "sm" | "md" | "lg"
export type ListItemInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                     | Default / condition                             | Affected styles                         |
| -------------------------------------------- | ----------------------------------------------- | --------------------------------------- |
| `--c-list-background-color`                  | `transparent`                                   | `background`                            |
| `--c-list-border-color`                      | `var(--c-sys-surface-card-border-color)`        | `border`, `border-bottom`, `border-top` |
| `--c-list-border-radius`                     | `var(--c-sys-surface-card-border-radius)`              | `border-radius`                         |
| `--c-list-border-width`                      | `var(--c-sys-surface-card-border-width)`        | `border`, `border-bottom`, `border-top` |
| `--c-list-box-shadow`                        | `var(--c-sys-surface-card-shadow)`              | `box-shadow`                            |
| `--c-list-empty-color`                       | `var(--c-list-text-color)`                      | `color`                                 |
| `--c-list-empty-padding`                     | `16px`                                          | `padding`                               |
| `--c-list-font-size`                         | `var(--c-sys-font-size-md)`                     | `font-size`                             |
| `--c-list-font-size-header`                  | `var(--c-font-size-title-1)`                    | `font-size`                             |
| `--c-list-font-weight-header`                | `var(--c-sys-font-weight-medium)`               | `font-weight`                           |
| `--c-list-item-prefix-margin-right`          | `var(--c-sys-space-7)`                          | `margin-inline-end`                     |
| `--c-list-item-suffix-margin-left`           | `var(--c-sys-space-7)`                          | `margin-inline-start`                   |
| `--c-list-line-height`                       | `var(--c-line-height)`                          | `line-height`                           |
| `--c-list-line-height-header`                | `1.5`                                           | `line-height`                           |
| `--c-list-loading-padding`                   | `0px`                                           | `padding`                               |
| `--c-list-size-lg-padding-horizontal-footer` | `var(--c-list-size-lg-padding-horizontal-item)` | `padding`                               |
| `--c-list-size-lg-padding-horizontal-header` | `var(--c-sys-space-7)`                          | `padding`                               |
| `--c-list-size-lg-padding-horizontal-item`   | `var(--c-sys-space-7)`                          | `padding`                               |
| `--c-list-size-lg-padding-vertical-footer`   | `var(--c-list-size-lg-padding-vertical-item)`   | `padding`                               |
| `--c-list-size-lg-padding-vertical-header`   | `var(--c-sys-space-6)`                          | `padding`                               |
| `--c-list-size-lg-padding-vertical-item`     | `17px`                                          | `padding`                               |
| `--c-list-size-md-padding-horizontal-footer` | `var(--c-list-size-md-padding-horizontal-item)` | `padding`                               |
| `--c-list-size-md-padding-horizontal-header` | `var(--c-sys-space-6)`                          | `padding`                               |
| `--c-list-size-md-padding-horizontal-item`   | `var(--c-sys-space-6)`                          | `padding`                               |
| `--c-list-size-md-padding-vertical-footer`   | `var(--c-list-size-md-padding-vertical-item)`   | `padding`                               |
| `--c-list-size-md-padding-vertical-header`   | `var(--c-sys-space-5)`                          | `padding`                               |
| `--c-list-size-md-padding-vertical-item`     | `13px`                                          | `padding`                               |
| `--c-list-size-sm-padding-horizontal-footer` | `var(--c-list-size-sm-padding-horizontal-item)` | `padding`                               |
| `--c-list-size-sm-padding-horizontal-header` | `var(--c-sys-space-5)`                          | `padding`                               |
| `--c-list-size-sm-padding-horizontal-item`   | `var(--c-sys-space-5)`                          | `padding`                               |
| `--c-list-size-sm-padding-vertical-footer`   | `var(--c-list-size-sm-padding-vertical-item)`   | `padding`                               |
| `--c-list-size-sm-padding-vertical-header`   | `var(--c-sys-space-4)`                          | `padding`                               |
| `--c-list-size-sm-padding-vertical-item`     | `9px`                                           | `padding`                               |
| `--c-list-text-color`                        | `var(--c-sys-color-content-primary)`                         | `color`                                 |
| `--c-list-text-color-header`                 | `var(--c-sys-color-content-primary)`                         | `color`                                 |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-list-background-color: transparent;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
