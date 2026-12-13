## Badge API

Import `Badge`, `BadgeProps`, and `BadgeInstance` from `@cedar-design/ui-react/badge`, and its stylesheet from `@cedar-design/ui-react/badge/style`.

### Badge Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `string \| number` | - | Number or text shown inside the badge; omitting `content` renders a dot indicator by default. |
| `dot` | `boolean` | `false` | Forces dot presentation even when `content` is supplied (an omitted `content` also renders a dot). |
| `max` | `number` | `99` | Numeric cap; numeric `content` values above `max` display `{max}+`, and `0` removes the cap. |
| `show` | `boolean` | `true` | Shows or hides the badge indicator. |
| `showZero` | `boolean` | `false` | Displays a numeric `0` count when `true`. |
| `description` | `string` | - | Plain-text host content used when `children` is omitted. |
| `mode` | `'floating' \| 'inline'` | `'floating'` | Floating or inline badge layout; standalone badges with no host always use the inline layout. |
| `position` | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left' \| 'left' \| 'right'` | `'top-right'` | Corner or side placement for floating badges. |
| `inlinePosition` | `'start' \| 'end'` | `'end'` | Logical start or end placement for inline badges. |
| `offsetX` | `number` | `0` | Horizontal pixel offset for floating badges. |
| `offsetY` | `number` | `0` | Vertical pixel offset for the badge indicator. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Badge indicator size. |
| `status` | `'default' \| 'primary' \| 'secondary' \| 'info' \| 'success' \| 'warning' \| 'danger' \| 'accent'` | `'danger'` | Semantic status color. |
| `variant` | `'default' \| 'outline' \| 'tonal'` | `'default'` | Visual appearance variant. |
| `color` | `string` | - | Custom indicator background color (border/text color for `outline`; translucent soft fill/text color for `tonal`). |
| `textColor` | `string` | - | Custom indicator text color. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `badgeContent` | `ReactNode` | Custom indicator node replacing the default dot or value pill. |
| `children` | `ReactNode` | Host content wrapped by the badge; takes precedence over `description`. Without `children` or `description`, the badge renders standalone inline. |

### Ref

`ref` (`BadgeInstance`, `HTMLSpanElement`) points to the root `span` element.
