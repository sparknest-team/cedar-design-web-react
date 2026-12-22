## API

Import `Image`, `ImagePreview`, `ImagePreviewGroup`, `previewImage`, and their types from `@cedar-design/ui-react/image`. The stylesheet is `@cedar-design/ui-react/image/style`.

### Image Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `src` | Thumbnail image source URL. | `string` | - |
| `previewSrc` | High-resolution image URL shown in the preview viewer; falls back to `src` when omitted. | `string` | - |
| `fallbackSrc` | Fallback image URL loaded when the primary `src` fails. | `string` | - |
| `alt` | Accessible alternative text for the image. | `string` | - |
| `width` | Thumbnail container width. | `string \| number` | - |
| `height` | Thumbnail container height. | `string \| number` | - |
| `objectFit` | CSS `object-fit` mode for the thumbnail image. | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'fill'` |
| `objectPosition` | CSS `object-position` aligning image content inside its box. | `string` | `'50% 50%'` |
| `radius` | Corner border radius of the thumbnail. | `string \| number` | `0` |
| `lazy` | Defers loading offscreen thumbnail images when `true`. | `boolean` | `false` |
| `imgProps` | Native attributes forwarded to the thumbnail `img` element. | `ImgHTMLAttributes<HTMLImageElement>` | - |
| `description` | Caption text rendered in the thumbnail footer. | `string` | - |
| `loadDescription` | Caption text displayed while the thumbnail is loading. | `string` | - |
| `hideFooter` | Hides the caption footer, or passes `'never'` to keep it visible unconditionally. | `boolean \| 'never'` | `false` |
| `footerPosition` | Places the footer overlay inside the image box (`'inner'`) or below it (`'outer'`). | `'inner' \| 'outer'` | `'inner'` |
| `footerClass` | Additional class names applied to the footer bar. | `PopupClassValue` | - |
| `showLoader` | Shows the built-in loading indicator while loading. | `boolean` | `false` |
| `ripple` | Enables ripple feedback on interactive thumbnails. | `boolean` | `false` |
| `block` | Displays the thumbnail wrapper as a block-level box. | `boolean` | `true` |
| `previewDisabled` | Disables opening the preview viewer on thumbnail activation. | `boolean` | `false` |
| `open` | Controlled visibility of the standalone preview viewer. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled visibility of the standalone preview viewer. | `boolean` | `false` |
| `popupContainer` | Mount target for the preview overlay. | `PopupContainer` | - |
| `previewedImgProps` | Native attributes forwarded to the previewed `img` element. | `ImgHTMLAttributes<HTMLImageElement>` | - |
| `previewProps` | Additional viewer options forwarded to the embedded `ImagePreview`. | `Partial<ImagePreviewProps>` | - |

### Image Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `placeholder` | `ReactNode` | Custom placeholder content shown before the image finishes loading. |
| `loader` | `ReactNode` | Custom loading indicator node. |
| `error` | `ReactNode` | Custom fallback content rendered upon load failure. |
| `errorIcon` | `ReactNode` | Custom icon inside the default error state. |
| `extra` | `ReactNode` | Extra action content rendered in the thumbnail footer. |
| `previewActions` | `ReactNode` | Extra action nodes appended to the standalone preview toolbar. |

### Image Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fires when standalone preview visibility is requested to change. |
| `onLoad` | `(event: SyntheticEvent<HTMLImageElement>) => void` | Fires when the thumbnail image loads successfully. |
| `onError` | `(event: SyntheticEvent<HTMLImageElement>) => void` | Fires when the thumbnail image fails to load. |

### Image Methods

Access instance methods via `ref` (`ImageInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `showPreview` | `() => void` | Programmatically requests opening the preview for this thumbnail. |

### ImagePreview Props

Import `ImagePreview` from the `image` subpath or access `Image.Preview`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `src` | Source URL of the previewed image. | `string` | - |
| `open` | Controlled open state of the viewer. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled open state. | `boolean` | `false` |
| `popupContainer` | Portal mount target (selector, element, or `false` for inline mounting). | `PopupContainer` | - |
| `interaction` | Selects gesture and toolbar interaction mode. | `'auto' \| 'touch' \| 'desktop'` | `'auto'` |
| `showToolbar` | Shows or hides the action toolbar. | `boolean` | `true` |
| `actionsLayout` | Selects and orders built-in toolbar actions. | `ImagePreviewActionName[]` | - |
| `defaultScale` | Initial zoom scale when opened (positive number). | `number` | `1` |
| `minScale` | Minimum zoom scale (positive number). | `number` | `0.5` |
| `maxScale` | Maximum zoom scale (positive number). | `number` | `8` |
| `scaleStep` | Zoom increment/decrement step (positive number). | `number` | `0.5` |
| `wheelZoom` | Enables mouse-wheel zooming. | `boolean` | - |
| `keyboard` | Enables keyboard shortcuts while open. | `boolean` | - |
| `draggable` | Allows dragging to pan the previewed image. | `boolean` | `true` |
| `keepDragOffset` | Retains drag pan offset across scale resets and image switches. | `boolean` | `false` |
| `imagePreventDefault` | Prevents default browser actions on the previewed image. | `boolean` | `false` |
| `lockScroll` | Locks document scrolling while the preview is open. | `boolean` | `true` |
| `closable` | Shows the close control button. | `boolean` | `true` |
| `escToClose` | Closes the preview when `Escape` is pressed. | `boolean` | `true` |
| `overlayClosable` | Closes the preview when clicking the backdrop. | `boolean` | `true` |
| `previewedImgProps` | Native attributes forwarded to the stage `img` element. | `ImgHTMLAttributes<HTMLImageElement>` | - |

### ImagePreview Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `image` | `(props: ImagePreviewImageSlotProps) => ReactNode` | Customizes stage image rendering, receiving transform state, `src`, and `previewedImgProps`. |
| `actions` | `ReactNode` | Custom action nodes appended to the toolbar. |
| `closeIcon` | `ReactNode` | Custom icon inside the close button. |
| `overlay` | `ReactNode` | Custom backdrop overlay node. |
| `extra` | `ReactNode` | Extra content rendered inside the preview layer. |

### ImagePreview Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fires when viewer visibility requests an update. |
| `onOpen` | `() => void` | Fires when opening starts. |
| `onOpened` | `() => void` | Fires when the opening transition completes. |
| `onClose` | `() => void` | Fires when closing starts. |
| `onClosed` | `() => void` | Fires when the closing transition completes. |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | Fires when `Escape` is pressed while open. |
| `onPrev` | `() => void` | Fires when previous-image navigation is triggered. |
| `onNext` | `() => void` | Fires when next-image navigation is triggered. |
| `onLongPress` | `() => void` | Fires on touch long-press on the stage image. |

### ImagePreview Methods

Access viewer controls via `ref` (`ImagePreviewInstance`). Visibility requests use the current committed options.

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Requests opening the preview viewer. |
| `close` | `() => void` | Requests closing the preview viewer. |
| `reset` | `() => void` | Resets zoom scale, rotation, and pan offset. |
| `zoomIn` | `() => void` | Zooms in by `scaleStep`. |
| `zoomOut` | `() => void` | Zooms out by `scaleStep`. |
| `zoomTo` | `(value: number) => void` | Zooms to a specific scale factor. |
| `rotateLeft` | `() => void` | Rotates counter-clockwise by 90 degrees. |
| `rotateRight` | `() => void` | Rotates clockwise by 90 degrees. |
| `toggleFullscreen` | `() => Promise<void> \| undefined` | Toggles browser fullscreen mode on the viewer. |

### ImagePreviewGroup Props

Use `ImagePreviewGroup` or `Image.PreviewGroup`. In addition to the group props below, it inherits zoom, toolbar, gesture, and mounting props from `ImagePreview`. Image numbering is 1-based; when an updated image list makes controlled `value` out of range, the group displays the closest available image and requests its number.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `images` | Explicit list of image URLs; when omitted, grouped `Image` thumbnails register automatically in DOM order. | `readonly string[]` | - |
| `value` | Controlled 1-based active image number. | `number` | - |
| `defaultValue` | Initial uncontrolled 1-based active image number. | `number` | `1` |
| `loop` | Enables wraparound navigation between the first and last images. | `boolean` | `false` |
| `open` | Controlled open state of the group viewer. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled open state of the group viewer. | `boolean` | `false` |

### ImagePreviewGroup Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Grouped `Image` thumbnails and surrounding content. |
| `indicator` | `(info: { imageNumber: number; length: number }) => ReactNode` | Customizes the page indicator, receiving 1-based `imageNumber` and `length`. |
| `actions` | `(info: { url: string \| undefined }) => ReactNode` | Custom toolbar actions receiving the current image `url`. |
| `extra` | `(info: { url: string \| undefined }) => ReactNode` | Custom extra overlay content receiving the current image `url`. |
| `closeIcon` | `ReactNode` | Custom close button icon. |

### ImagePreviewGroup Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: number) => void` | Runs first on image selection requests with the next 1-based image number. |
| `onChange` | `(value: number, previous: number) => void` | Runs after `onValueChange` with `(next, previous)`; across consecutive requests, `previous` tracks the last requested number until controlled `value` updates. |
| `onOpenChange` | `(open: boolean) => void` | Fires when group viewer visibility requests a change. |
| `onLongPress` | `(imageNumber: number) => void` | Fires on touch long-press with the 1-based `imageNumber`. |

### ImagePreviewGroup Methods

Access group controls via `ref` (`ImagePreviewGroupInstance`), which also includes all zoom, rotation, reset, and fullscreen methods from `ImagePreviewInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `(imageNumber?: number) => void` | Opens the group viewer, optionally targeting a 1-based `imageNumber`. |
| `close` | `() => void` | Closes the group viewer. |
| `prev` | `() => void` | Moves to the previous image in the group. |
| `next` | `() => void` | Moves to the next image in the group. |
| `to` | `(imageNumber: number) => void` | Jumps to the specified 1-based `imageNumber`. |

### Image Service

| Method | Signature | Description |
| --- | --- | --- |
| `Image.preview` | `(options: ImagePreviewUserOptions) => ImagePreviewExpose` | Opens a programmatic preview in the browser using `src`, `images`, or `ImagePreviewOptions` (supporting the same multi-image selection callbacks), returning a control handle. |
| `previewImage` | `(options: ImagePreviewUserOptions) => ImagePreviewExpose` | Standalone function alias equivalent to `Image.preview`. |

## Types

```ts
import {
  ImagePreview,
  imagePreview,
  ImagePreviewFn,
  previewImage,
  ImagePreviewGroup,
  ImagePreviewAction,
  Image,
  type ImageFit,
  type ImageInstance,
  type ImageInteraction,
  type ImagePreviewActionInstance,
  type ImagePreviewActionName,
  type ImagePreviewActionProps,
  type ImagePreviewActionSlots,
  type ImagePreviewExpose,
  type ImagePreviewGroupInstance,
  type ImagePreviewGroupProps,
  type ImagePreviewGroupSlots,
  type ImagePreviewImageSlotProps,
  type ImagePreviewInstance,
  type ImagePreviewOptions,
  type ImagePreviewProps,
  type ImagePreviewSlots,
  type ImagePreviewUserOptions,
  type ImageProps,
  type ImageSlots,
} from '@cedar-design/ui-react'
```

```ts
export type ImageInteraction = "auto" | "touch" | "desktop"
export type ImagePreviewActionName = | "prev" | "next" | "fullScreen" | "rotateLeft" | "rotateRight" | "originalSize" | "zoomOut" | "zoomIn" | "download" | "close"
export type ImagePreviewActionInstance = HTMLButtonElement
export type ImageFit = "fill" | "contain" | "cover" | "none" | "scale-down"
export type ImagePreviewUserOptions = ImagePreviewOptions | string | readonly string[]
```

## FAQ

### `ImagePreview` prop notes

1. **Keyboard shortcuts (`keyboard`)**: Set `keyboard={true}` to enable preview keyboard shortcuts independently of `actionsLayout`; `Escape` dismissal is controlled by `escToClose`.
   - `Escape`: close the preview
   - `ArrowLeft`: previous image
   - `ArrowRight`: next image
   - `ArrowUp`: zoom in
   - `ArrowDown`: zoom out
   - `Space`: restore original size
2. **Initial zoom (`defaultScale`)**: Sets the initial zoom ratio when opening the preview. For example, `1.5` displays the image at 1.5x its original size initially.
3. **Zoom step (`scaleStep`)**: Sets the zoom increment/decrement for mouse wheel, double-click, and toolbar zoom controls.

### `ImagePreviewGroup` numbering and styling

`value` and `defaultValue` on `ImagePreviewGroup` are **1-based** (`1` denotes the first image). Imperative `open(imageNumber = 1)` and `to(imageNumber)` on `ref` (`ImagePreviewGroupInstance`) use the same 1-based numbering and ignore invalid or non-integer values; `prev()` and `next()` preserve 1-based numbering across `loop` boundaries. User navigation invokes `onValueChange(imageNumber)` followed by `onChange(imageNumber, previousImageNumber)`, whereas external updates to controlled `value` do not fire `onChange`. Touch long-press invokes `onLongPress(imageNumber)`, and the `indicator` render prop receives `{ imageNumber, length }`. Internal image array indices remain zero-based.

Root `className` and `style` on `Image` merge onto the outer thumbnail wrapper; use `imgProps={{ className, style }}` to style the inner thumbnail `<img>` element (and `previewedImgProps` for the stage `<img>` inside the preview viewer). `onOpenChange` is a synchronous visibility-request notification fired once per state transition; returning a `Promise` from `onOpenChange` does not control loading state.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                                   | Default / condition                                                     | Affected styles                          |
| ---------------------------------------------------------- | ----------------------------------------------------------------------- | ---------------------------------------- |
| `--c-image-border-radius`                                  | `var(--c-sys-radius-sm)`                                                | `border-radius`                          |
| `--c-image-description-footer-inner-text-color`            | `var(--c-color-white)`                                                  | `color`                                  |
| `--c-image-description-footer-outer-text-color`            | `var(--c-color-neutral-6)`                                              | `color`                                  |
| `--c-image-error-background-color`                         | `var(--c-color-neutral-1)`                                              | `background-color`                       |
| `--c-image-error-text-color`                               | `var(--c-color-neutral-4)`                                              | `color`                                  |
| `--c-image-font-size-description`                          | `var(--c-sys-font-size-md)`                                             | `font-size`                              |
| `--c-image-font-size-error-icon`                           | `60px`                                                                  | `height`, `width`                        |
| `--c-image-font-size-error-text`                           | `var(--c-sys-font-size-xs)`                                             | `font-size`                              |
| `--c-image-font-size-loader-spin`                          | `32px`                                                                  | `font-size`                              |
| `--c-image-font-size-loader-spin-text`                     | `var(--c-font-size-title-1)`                                            | `font-size`                              |
| `--c-image-font-size-title`                                | `var(--c-font-size-title-1)`                                            | `font-size`                              |
| `--c-image-font-weight-title`                              | `var(--c-sys-font-weight-medium)`                                       | `font-weight`                            |
| `--c-image-footer-inner-background-color`                  | `linear-gradient(360deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0) 100%)` | `background`                             |
| `--c-image-footer-inner-text-color`                        | `var(--c-color-white)`                                                  | `color`                                  |
| `--c-image-footer-outer-text-color`                        | `var(--c-color-neutral-8)`                                              | `color`                                  |
| `--c-image-line-height-error-text`                         | `1.6667`                                                                | `line-height`                            |
| `--c-image-loader-background-color`                        | `var(--c-color-neutral-1)`                                              | `background-color`                       |
| `--c-image-loader-spin-text-color`                         | `var(--c-sys-color-content-brand)`                                      | `color`                                  |
| `--c-image-loader-spin-text-text-color`                    | `var(--c-color-neutral-6)`                                              | `color`                                  |
| `--c-image-padding-footer-inner-horizontal`                | `16px`                                                                  | `padding`                                |
| `--c-image-padding-footer-inner-vertical`                  | `9px`                                                                   | `padding`                                |
| `--c-image-preview-arrow-background-color`                 | `rgba(255, 255, 255, 0.3)`                                              | `background-color`                       |
| `--c-image-preview-arrow-background-color-disabled`        | `rgba(255, 255, 255, 0.2)`                                              | `background-color`                       |
| `--c-image-preview-arrow-background-color-hover`           | `rgba(255, 255, 255, 0.5)`                                              | `background-color`                       |
| `--c-image-preview-arrow-font-size`                        | `var(--c-size-4)`                                                       | `font-size`                              |
| `--c-image-preview-arrow-icon-color`                       | `var(--c-color-white)`                                                  | `color`                                  |
| `--c-image-preview-arrow-icon-color-disabled`              | `rgba(255, 255, 255, 0.3)`                                              | `color`                                  |
| `--c-image-preview-arrow-position`                         | `var(--c-sys-space-7)`                                                  | `inset-inline-end`, `inset-inline-start` |
| `--c-image-preview-arrow-size`                             | `var(--c-size-8)`                                                       | `height`, `width`                        |
| `--c-image-preview-border-radius-action`                   | `var(--c-sys-radius-sm)`                                                | `border-radius`                          |
| `--c-image-preview-border-radius-loading`                  | `var(--c-sys-radius-md)`                                                | `border-radius`                          |
| `--c-image-preview-border-radius-toolbar`                  | `var(--c-sys-radius-md)`                                                | `border-radius`                          |
| `--c-image-preview-color-action-background-color`          | `transparent`                                                           | `background-color`                       |
| `--c-image-preview-color-action-disabled-background-color` | `transparent`                                                           | `background-color`                       |
| `--c-image-preview-color-action-disabled-text`             | `var(--c-color-text-4)`                                                 | `color`                                  |
| `--c-image-preview-color-action-hover-background-color`    | `var(--c-color-neutral-2)`                                              | `background-color`                       |
| `--c-image-preview-color-action-hover-text`                | `var(--c-sys-color-content-brand)`                                      | `color`                                  |
| `--c-image-preview-color-action-text`                      | `var(--c-color-neutral-8)`                                              | `color`                                  |
| `--c-image-preview-color-close-btn-background-color`       | `rgba(0, 0, 0, 0.5)`                                                    | `background`                             |
| `--c-image-preview-color-close-btn-text`                   | `var(--c-color-white)`                                                  | `color`                                  |
| `--c-image-preview-color-loading-background-color`         | `#232324`                                                               | `background-color`                       |
| `--c-image-preview-color-loading-text`                     | `var(--c-sys-color-content-brand)`                                      | `color`                                  |
| `--c-image-preview-color-scale-value-text`                 | `var(--c-color-white)`                                                  | `color`                                  |
| `--c-image-preview-color-toolbar-background-color`         | `var(--c-color-bg-2)`                                                   | `background-color`                       |
| `--c-image-preview-font-size-action`                       | `14px`                                                                  | `font-size`                              |
| `--c-image-preview-font-size-loading`                      | `18px`                                                                  | `font-size`                              |
| `--c-image-preview-margin-action-right`                    | `var(--c-spacing-none)`                                                 | `margin-inline-end`                      |
| `--c-image-preview-overlay-background-color`               | `var(--c-color-overlay-bg)`                                             | `background-color`                       |
| `--c-image-preview-padding-action-content`                 | `13px`                                                                  | `padding`                                |
| `--c-image-preview-position-close-btn-right`               | `36px`                                                                  | `inset-inline-end`                       |
| `--c-image-preview-position-close-btn-top`                 | `36px`                                                                  | `top`                                    |
| `--c-image-preview-position-toolbar-bottom`                | `46px`                                                                  | `bottom`                                 |
| `--c-image-preview-size-close-btn-width`                   | `32px`                                                                  | `height`, `line-height`, `width`         |
| `--c-image-preview-size-close-icon`                        | `14px`                                                                  | `font-size`                              |
| `--c-image-preview-size-loading-height`                    | `48px`                                                                  | `height`                                 |
| `--c-image-preview-size-loading-width`                     | `48px`                                                                  | `width`                                  |
| `--c-image-preview-spacing-loading-padding`                | `var(--c-spacing-5)`                                                    | `padding`                                |
| `--c-image-preview-spacing-toolbar-horizontal`             | `var(--c-sys-space-6)`                                                  | `padding`                                |
| `--c-image-preview-spacing-toolbar-vertical`               | `var(--c-sys-space-2)`                                                  | `padding`                                |
| `--c-image-spacing-actions-left`                           | `var(--c-sys-space-5)`                                                  | `padding-inline-start`                   |
| `--c-image-spacing-error-padding`                          | `var(--c-sys-space-6)`                                                  | `padding`                                |
| `--c-image-spacing-footer-top`                             | `var(--c-sys-space-2)`                                                  | `margin-top`                             |
| `--c-image-title-text-color-footer-inner`                  | `var(--c-color-white)`                                                  | `color`                                  |
| `--c-image-title-text-color-footer-outer`                  | `var(--c-color-text-1)`                                                 | `color`                                  |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-image-border-radius: var(--c-sys-radius-sm);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Custom styling

`--c-image-preview-arrow-font-size` controls preview-group arrows. Use preview-color-action-* and preview-padding-action-content for the toolbar, and footer variables for the bottom bar. Error/loading layers fill the image without an extra 100px minimum height. Zoom/track transitions use system motion and stop under reduced motion.
