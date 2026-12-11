## List API

Import `List`, `ListItem`, and virtual list types from `@cedar-design/ui-react/list`, and the stylesheet from `@cedar-design/ui-react/list/style`.

### List Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly T[]` | - | Data array rendered via `renderItem`; explicit `children` take precedence when supplied. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | List row density size. |
| `bordered` | `boolean` | `true` | Toggles the outer border around the list. |
| `split` | `boolean` | `true` | Toggles dividers between list rows. |
| `loading` | `boolean` | `false` | Displays loading feedback and marks the list busy. |
| `maxHeight` | `number \| string` | `0` | Constrains the maximum scrollable height (`0` leaves height unconstrained). |
| `scrollbar` | `boolean \| ListScrollbarProps` | `true` | Customizes the scrollbar, or passes `false` to use native browser scrolling. |
| `virtualListProps` | `ListVirtualListProps<T>` | - | Enables the virtual viewport for `data` rows; options include `height`, `estimatedSize`, `fixedSize`, `threshold`, `buffer`, `itemKey`, and `component`. Supply stable item keys when rows can reorder. |

### List Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `List.Item` (`ListItem`) children; takes precedence over `data` and `renderItem`. |
| `renderItem` | `(scope: { item: T; index: number }) => ReactNode` | Renders each row from `data`. |
| `header` | `ReactNode` | Custom list header content. |
| `footer` | `ReactNode` | Custom list footer content. |
| `empty` | `ReactNode` | Custom empty-state content when the list has no items. |

### List Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onScroll` | `(event: Event) => void` | Receives native scroll events from the list viewport. |

### List Instance Methods

Access virtual viewport scrolling via `ref` (`ListInstance` / `ListExpose`).

| Method | Signature | Description |
| --- | --- | --- |
| `scrollIntoView` | `(options: { index?: number; key?: string \| number; align?: 'top' \| 'bottom' \| 'auto' }) => void` | Scrolls a `data` row into view by `index` or `key` when `virtualListProps` is enabled. Offscreen rows are first located by estimate, then aligned to their actual DOM position once mounted. |

### ListItem Render Props

Use `List.Item` or `ListItem` to render individual list rows (`role="listitem"`).

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Main row content. |
| `prefix` | `ReactNode` | Leading content placed before the main body. |
| `suffix` | `ReactNode` | Trailing content placed after the main body. |

### ListItem Ref

`ref` (`ListItemInstance`, `HTMLDivElement`) points to the row `div` element.
