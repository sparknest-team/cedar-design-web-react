## Collapse API

Import `Collapse`, `CollapseItem`, and their types from `@cedar-design/ui-react/collapse`, and the stylesheet from `@cedar-design/ui-react/collapse/style`.

### Collapse Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `CollapseActiveNames` (`(string \| number)[]`) | - | Controlled array of expanded panel names. |
| `defaultValue` | `CollapseActiveNames` | `[]` | Initial uncontrolled array of expanded panel names. |
| `accordion` | `boolean` | `false` | Allows at most one expanded panel at a time when `true`. |
| `destroyOnHide` | `boolean` | `false` | Unmounts closed panel content after the exit transition finishes; can also be overridden on individual items. |
| `showExpandIcon` | `boolean` | - | Controls expand icon visibility across panels unless overridden on an individual item. |
| `expandIconPosition` | `'left' \| 'right'` | `'left'` | Position of the expand icon in panel headers. |
| `bordered` | `boolean` | `true` | Renders an outer border around the collapse group. |
| `divider` | `boolean` | `true` | Renders dividers between collapse items. |
| `offset` | `boolean` | `false` | Adds spacing offset around expanded panel items. |

### Collapse Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `Collapse.Item` (`CollapseItem`) elements. |
| `expandIcon` | `(state: { expanded: boolean; disabled: boolean; position: 'left' \| 'right' }) => ReactNode` | Group-level custom expand icon renderer; an item-level `expandIcon` takes precedence. |

### Collapse Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(names: CollapseActiveNames) => void` | Reports the proposed array of expanded panel names first. |
| `onChange` | `(names: CollapseActiveNames, event: Event) => void` | Runs after `onValueChange` with the same proposed array and the triggering native event. |

### Collapse Instance Methods

Access instance methods via `ref` (`CollapseInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `toggleAll` | `(options: { expand: boolean \| 'inverse'; skipDisabled?: boolean }) => void` | Expands all (`true`), collapses all (`false`), or inverts (`'inverse'`) panels; `skipDisabled` preserves the state of disabled panels. Uses the current configuration and has no effect in `accordion` mode. |

### CollapseItem Props

Use `Collapse.Item` or `CollapseItem` for individual panels.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string \| number` (required) | - | Unique identifier of the panel item within `Collapse`. |
| `headingLevel` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | - | Wraps the panel header toggle in a semantic heading level `1` through `6`. |
| `region` | `boolean` | `true` | Exposes the panel body as a named landmark region (`role="region"`) by default. |
| `disabled` | `boolean` | `false` | Prevents activating the panel toggle when `true`. |
| `showExpandIcon` | `boolean` | `true` | Shows or hides the expand icon for this item. |
| `destroyOnHide` | `boolean` | `false` | Unmounts this item's body content after its exit transition completes. |

### CollapseItem Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Header title content of the panel. |
| `extra` | `ReactNode` | Header actions rendered separately from the title toggle button. |
| `children` | `ReactNode` | Collapsible body content of the panel. |
| `expandIcon` | `(state: { expanded: boolean; disabled: boolean; position: 'left' \| 'right' }) => ReactNode` | Item-specific expand icon renderer; overrides `Collapse`'s `expandIcon`. |

### CollapseItem Ref

`ref` (`CollapseItemInstance`, `HTMLDivElement`) points to the item's root `div` element.
