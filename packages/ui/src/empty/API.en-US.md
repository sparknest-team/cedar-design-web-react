## Empty API

Import `Empty`, `EmptyProps`, `EmptyImageSize`, and `EmptyInstance` from `@cedar-design/ui-react/empty`, and its stylesheet from `@cedar-design/ui-react/empty/style`.

Cedar `ConfigProvider` can provide `renderEmpty` for an `Empty` instance that specifies no custom `image`, `imageUrl`, `description`, `children`, or `extra`.

### Empty Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `description` | `string` | - | Plain-text description; falls back to the active Cedar locale string when both `children` and `description` are omitted. |
| `showDescription` | `boolean` | `true` | Controls visibility of the description area. |
| `imageUrl` | `string` | - | Image URL rendered in the graphic slot when `image` is not supplied. |
| `alt` | `string` | `""` | Alternative text for the `imageUrl` image element. |
| `imageSize` | `EmptyImageSize` (`ComponentSize \| number \| string`) | `'md'` | Graphic size accepting a named preset (`'xs'`–`'xl'`), numeric pixels, or a CSS length. |
| `showIcon` | `boolean` | `true` | Shows or hides the graphic area. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Rich description content; takes precedence over `description`. |
| `image` | `ReactNode` | Custom image or icon node; takes precedence over `imageUrl` and the built-in icon. |
| `extra` | `ReactNode` | Recovery action controls (such as refreshing a list or clearing filters); remains available even when the description or icon is hidden. |

### Ref

`ref` (`EmptyInstance`, `HTMLDivElement`) points to the root `div` element.
