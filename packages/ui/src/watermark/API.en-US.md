## API

# Watermark API

Import `Watermark` and related types (`WatermarkProps`, `WatermarkInstance`, `WatermarkExpose`, `WatermarkFont`, `WatermarkError`) from `@cedar-design/ui-react/watermark` and its stylesheet from `@cedar-design/ui-react/watermark/style`.

`Watermark` places a decorative, pointer-transparent layer over its children. The root `div` accepts native `HTMLAttributes<HTMLDivElement>` attributes (except native `content` and `onError`).

### Watermark Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `content` | Supply a single text string or an array of text lines; when `image` is also provided, the image takes priority and falls back to `content` if image loading fails. | `string \| string[]` | `-` |
| `image` | Watermark image URL; takes priority over `content`, falling back to `content` when the image fails to load. | `string` | `-` |
| `width` | Mark width in pixels; derived from the image or measured text width when omitted. | `number` | `-` |
| `height` | Mark height in pixels; derived from the image (scaled proportionally when only `width` is given) or total text line height when omitted. | `number` | `-` |
| `gap` | Horizontal and vertical spacing in pixels `[gapX, gapY]`. | `[number, number]` | `[90, 90]` |
| `offset` | Horizontal and vertical offset in pixels; defaults to half of each gap. | `[number, number]` | `[gap[0] / 2, gap[1] / 2]` |
| `rotate` | Rotation angle in degrees. | `number` | `-22` |
| `alpha` | Opacity from `0` to `1`. | `number` | `1` |
| `grayscale` | Render the watermark tile in grayscale. | `boolean` | `false` |
| `zIndex` | `z-index` of the watermark layer. | `number` | `6` |
| `repeat` | Tile the watermark repeatedly across the container. | `boolean` | `true` |
| `staggered` | Repeat tiles in staggered rows (effective when `repeat` is `true`). | `boolean` | `true` |
| `fullscreen` | Mount a viewport-sized watermark layer on the owning document's `body`. | `boolean` | `false` |
| `font` | Text font configuration; see `WatermarkFont Props` below. | `WatermarkFont` | `-` |
| `antiTamper` | Restore the watermark layer automatically if it is removed or its observed attributes (`class`, `style`, `aria-hidden`) change. | `boolean` | `true` |

### Watermark Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered beneath the pointer-transparent watermark layer. |

### Watermark Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onError` | `(payload: WatermarkError) => void` | Fired when image loading or canvas rendering fails; `payload` contains `source` (`'image' \| 'canvas'`) and the underlying `error`. |

### Watermark Methods

Access `WatermarkInstance` (aliased as `WatermarkExpose`) via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `redraw` | `() => Promise<void>` | Redraw the watermark layer from the current props and computed theme color, returning `Promise<void>`. |

### WatermarkFont Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `color` | Text fill color; uses `--c-watermark-content-color` from the root element when omitted (falling back to `'rgba(0, 0, 0, 0.15)'`). | `string` | `'--c-watermark-content-color'` |
| `fontSize` | Font size in pixels. | `number` | `16` |
| `fontFamily` | Font family name. | `string` | `'sans-serif'` |
| `fontStyle` | Font style. | `'normal' \| 'italic' \| 'oblique'` | `'normal'` |
| `fontWeight` | Font weight. | `string \| number` | `'normal'` |
| `textAlign` | Text alignment (`'center'`, `'left'`, `'right'`, `'start'`, `'end'`). | `CanvasTextAlign` | `'center'` |
| `lineHeight` | Line height in pixels; defaults to `fontSize * 1.4` rounded to the nearest integer. | `number` | `Math.round(fontSize * 1.4)` |

## Types

```ts
import {
  Watermark,
  type WatermarkError,
  type WatermarkExpose,
  type WatermarkFont,
  type WatermarkInstance,
  type WatermarkProps,
} from '@cedar-design/ui-react'
```

```ts
export type WatermarkInstance = WatermarkExpose
```

## CSS Variables

The watermark reads its color from the computed CSS variable and redraws when a `class` or `style` change on the component or its current ancestors changes that color. Call `redraw()` after changes that cannot be observed, such as CSSOM or media query changes, or after moving it to a new ancestor. `anti-tamper` restores removal and class/style changes to the managed layer; it is not a security boundary.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                      | Default / condition   | Affected styles   |
| ----------------------------- | --------------------- | ----------------- |
| `--c-watermark-content-color` | `rgba(0, 0, 0, 0.15)` | Component styling |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-watermark-content-color: rgba(0, 0, 0, 0.15);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
