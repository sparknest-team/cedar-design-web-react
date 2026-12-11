## Link API

Import `Link`, `LinkProps`, `LinkInstance`, and `LinkUnderline` from `@cedar-design/ui-react/link`, and its stylesheet from `@cedar-design/ui-react/link/style`.

### Link Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | - | Destination URL; removed while `disabled` or `loading` until re-enabled. |
| `target` | `HTMLAttributeAnchorTarget` | - | Browsing context target passed through to the native anchor (suppressed while blocked). |
| `rel` | `string` | - | Relationship attribute passed through to the native anchor (suppressed while blocked). |
| `download` | `boolean \| string` | - | Download attribute passed through to the native anchor. |
| `disabled` | `boolean` | `false` | Suppresses navigation and `onClick`, removes the link from sequential `Tab` navigation, and removes the active `href` until re-enabled. |
| `loading` | `boolean` | `false` | Renders a spinner, sets `aria-busy`, suppresses navigation and `onClick`, leaves the `Tab` order, and removes the active `href` until loading clears. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Link text and icon size. |
| `status` | `SemanticStatus` | `'default'` | Semantic status color. |
| `hoverable` | `boolean` | `false` | Adds a hover background highlight when `true`. |
| `underline` | `'always' \| 'hover' \| 'none'` | `'none'` | Controls whether the underline shows always, on hover, or never. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Link text or inline content. |
| `icon` | `boolean \| ReactNode` | Pass `true` for the built-in decorative link icon, or pass a custom React node (replaced by the spinner while `loading`). |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLAnchorElement>) => void` | Fires when an enabled, non-loading link is activated. |

### Ref

`ref` (`LinkInstance`, `HTMLAnchorElement`) points to the native `a` element.
