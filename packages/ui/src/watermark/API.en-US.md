# Watermark API

Import `Watermark` and related types (`WatermarkProps`, `WatermarkInstance`, `WatermarkExposed`, `WatermarkFont`, `WatermarkError`) from `@cedar-design/ui-react/watermark` and its stylesheet from `@cedar-design/ui-react/watermark/style`.

`Watermark` places a decorative, pointer-transparent layer over its children. The root `div` accepts native `HTMLAttributes<HTMLDivElement>` attributes (except native `content` and `onError`).

### Watermark Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `string \| string[]` | `-` | Supply a single text string or an array of text lines; when `image` is also provided, the image takes priority and falls back to `content` if image loading fails. |
| `image` | `string` | `-` | Watermark image URL; takes priority over `content`, falling back to `content` when the image fails to load. |
| `width` | `number` | `-` | Mark width in pixels; derived from the image or measured text width when omitted. |
| `height` | `number` | `-` | Mark height in pixels; derived from the image (scaled proportionally when only `width` is given) or total text line height when omitted. |
| `gap` | `[number, number]` | `[90, 90]` | Horizontal and vertical spacing in pixels `[gapX, gapY]`. |
| `offset` | `[number, number]` | `[gap[0] / 2, gap[1] / 2]` | Horizontal and vertical offset in pixels; defaults to half of each gap. |
| `rotate` | `number` | `-22` | Rotation angle in degrees. |
| `alpha` | `number` | `1` | Opacity from `0` to `1`. |
| `grayscale` | `boolean` | `false` | Render the watermark tile in grayscale. |
| `zIndex` | `number` | `6` | `z-index` of the watermark layer. |
| `repeat` | `boolean` | `true` | Tile the watermark repeatedly across the container. |
| `staggered` | `boolean` | `true` | Repeat tiles in staggered rows (effective when `repeat` is `true`). |
| `fullscreen` | `boolean` | `false` | Mount a viewport-sized watermark layer on the owning document's `body`. |
| `font` | `WatermarkFont` | `-` | Text font configuration; see `WatermarkFont Props` below. |
| `antiTamper` | `boolean` | `true` | Restore the watermark layer automatically if it is removed or its observed attributes (`class`, `style`, `aria-hidden`) change. |

### Watermark Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered beneath the pointer-transparent watermark layer. |

### Watermark Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onError` | `(payload: WatermarkError) => void` | Fired when image loading or canvas rendering fails; `payload` contains `source` (`'image' \| 'canvas'`) and the underlying `error`. |

### Watermark Instance Methods

Access `WatermarkInstance` (aliased as `WatermarkExposed`) via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `redraw` | `() => Promise<void>` | Redraw the watermark layer from the current props and computed theme color, returning `Promise<void>`. |

### WatermarkFont Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string` | `'--c-watermark-content-color'` | Text fill color; uses `--c-watermark-content-color` from the root element when omitted (falling back to `'rgba(0, 0, 0, 0.15)'`). |
| `fontSize` | `number` | `16` | Font size in pixels. |
| `fontFamily` | `string` | `'sans-serif'` | Font family name. |
| `fontStyle` | `'normal' \| 'italic' \| 'oblique'` | `'normal'` | Font style. |
| `fontWeight` | `string \| number` | `'normal'` | Font weight. |
| `textAlign` | `CanvasTextAlign` | `'center'` | Text alignment (`'center'`, `'left'`, `'right'`, `'start'`, `'end'`). |
| `lineHeight` | `number` | `Math.round(fontSize * 1.4)` | Line height in pixels; defaults to `fontSize * 1.4` rounded to the nearest integer. |
