## Descriptions API

Import `Descriptions`, `DescriptionsItem`, and their types from `@cedar-design/ui-react/descriptions`, and the stylesheet from `@cedar-design/ui-react/descriptions/style`.

### Descriptions Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly DescriptionsData[]` | `[]` | Array of records containing `label`, `value`, and optional `span`; alternatively supply `DescriptionsItem` children. |
| `column` | `number \| ResponsiveValue` | `3` | Fixed column count or responsive breakpoint object; responsive counts use the owning document’s viewport. |
| `layout` | `'horizontal' \| 'vertical' \| 'inline-horizontal' \| 'inline-vertical' \| 'inline-auto'` | `'horizontal'` | Arrangement of labels and values. |
| `tableLayout` | `'auto' \| 'fixed'` | `'auto'` | CSS `table-layout` mode of the description table. |
| `align` | `'left' \| 'right' \| 'center' \| { label?: 'left' \| 'right' \| 'center'; value?: 'left' \| 'right' \| 'center' }` | `'left'` | Aligns labels and values together or independently. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | Density size of the description table. |
| `bordered` | `boolean` | `false` | Renders cell borders around labels and values. |
| `labelStyle` | `CSSProperties` | - | Inline style applied to label cells. |
| `valueStyle` | `CSSProperties` | - | Inline style applied to value cells. |
| `aria-label` | `string` | - | Native accessible label naming the description table. |
| `aria-labelledby` | `string` | - | Element ID reference naming the description table. |
| `ariaLabel` | `string` | - | CamelCase alias for `aria-label`. |

### Descriptions Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Optional heading rendered above the description table and linked as its accessible name. |
| `children` | `ReactNode` | `DescriptionsItem` (`Descriptions.DescriptionsItem`) children. |
| `renderLabel` | `(scope: { index: number; data: DescriptionsData; label: ReactNode \| (() => ReactNode) }) => ReactNode` | Custom renderer for record labels when `data` is used. |
| `renderValue` | `(scope: { index: number; data: DescriptionsData; value: ReactNode \| (() => ReactNode) }) => ReactNode` | Custom renderer for record values when `data` is used. |

### Descriptions Ref

`ref` (`DescriptionsInstance`, `HTMLDivElement`) points to the root `div` element.

### DescriptionsItem Props

Use `DescriptionsItem` or `Descriptions.DescriptionsItem` to declare items as JSX children.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `span` | `number` | `1` | Number of columns spanned by this item (positive integer). |

### DescriptionsItem Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `label` | `ReactNode \| (() => ReactNode)` | Item label node or render function. |
| `children` | `ReactNode` | Item value content. |
