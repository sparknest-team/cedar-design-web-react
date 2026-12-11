## Skeleton API

Import `Skeleton`, `SkeletonLine` (also available as `Skeleton.Line`), and `SkeletonShape` (also available as `Skeleton.Shape`) from `@cedar-design/ui-react/skeleton` and its stylesheet from `@cedar-design/ui-react/skeleton/style`.

### Skeleton Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `loading` | `boolean` | `true` | Whether to display the skeleton placeholder (`aria-busy="true"`). Renders `children` when `false`. |
| `animation` | `boolean` | `true` | Whether to enable the shimmer animation. |
| `avatar` | `boolean` | `false` | Whether to show an avatar placeholder. |
| `avatarSize` | `number \| string` | - | Avatar width and height, accepting a pixel number, numeric string, or CSS length. |
| `card` | `boolean` | `false` | Whether to show a card area placeholder. |
| `cardHeight` | `number \| string` | - | Card placeholder height, accepting a pixel number, numeric string, or CSS length. |
| `title` | `boolean` | `false` | Whether to show a title placeholder line. |
| `titleWidth` | `number \| string` | - | Title placeholder width, accepting a pixel number, numeric string, or CSS length. |
| `rows` | `number \| string` | `3` | Number of text placeholder rows. |
| `rowsWidth` | `(number \| string)[]` | `[]` | Widths for each text placeholder row, accepting pixel numbers, numeric strings, or CSS lengths. |
| `fullscreen` | `boolean` | `false` | Whether to render a full-viewport placeholder while loading. |
| `fullscreenZIndex` | `number \| string` | `100` | `z-index` layer of the fullscreen viewport placeholder. |

### Skeleton Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `template` | `ReactNode` | Custom placeholder content that replaces the default card, avatar, title, and row placeholders when not in fullscreen mode. |
| `children` | `ReactNode` | Ready content rendered when `loading` is `false`. |

### Skeleton Ref

`ref` (`SkeletonInstance`) points to the native root `HTMLDivElement` element.

### SkeletonLine Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rows` | `number` | `1` | Number of text placeholder lines. |
| `widths` | `(number \| string)[]` | `[]` | Widths for each line, accepting pixel numbers, numeric strings, or CSS lengths. |
| `lineHeight` | `number` | `20` | Height of each placeholder line in pixels. |
| `lineSpacing` | `number` | `15` | Vertical spacing between adjacent placeholder lines in pixels. |

### SkeletonLine Ref

`ref` (`SkeletonLineInstance`) points to the native `HTMLUListElement` (`<ul>`) element.

### SkeletonShape Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shape` | `'square' \| 'circle'` | `'square'` | Placeholder shape, either square or circle. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Placeholder size. |

### SkeletonShape Ref

`ref` (`SkeletonShapeInstance`) points to the native `HTMLDivElement` element.
