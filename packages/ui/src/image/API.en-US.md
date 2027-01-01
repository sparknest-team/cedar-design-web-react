## API

Import `Image`, `ImagePreview`, `ImagePreviewGroup`, `previewImage`, and their types from `@cedar-design/ui-react/image`. The stylesheet is `@cedar-design/ui-react/image/style`.

### Image Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `src` | Thumbnail image source URL (always a plain string; omit when resolving `fileKey`-only records on demand via `resolveUrl`, or pass a short-lived signed URL for zero-overhead initial paint with automatic single 403 refresh). | `string` | - |
| `previewSrc` | High-resolution image URL shown in the preview viewer; falls back to the resolved thumbnail URL or `src` when omitted. | `string` | - |
| `fallbackSrc` | Fallback image URL loaded when the primary source (and any single `resolveUrl` refresh retry) fails. | `string` | - |
| `resolveUrl` | Dynamic URL resolver and expired-signature refresher receiving `{ src, action }` (`action` is `'thumbnail' \| 'preview' \| 'download'`), ideal for private OSS / S3 / MinIO presigned URLs or `fileKey`-only payloads. | `(context: { src?: string; action: 'thumbnail' \| 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | - |
| `beforeDownload` | Async pre-download guard for the built-in preview toolbar download action; disables the download button while a returned `Promise` is pending, and aborts built-in `<a>` download (and skips `onDownload`) when returning `false` or rejecting (e.g., permission veto or custom `fetch` Blob / JSBridge download takeover). | `(context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | - |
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
| `onError` | `(event: SyntheticEvent<HTMLImageElement>) => void` | Fires when the thumbnail image fails to load after exhausting any single `resolveUrl` retry. |
| `onDownload` | `(context: { url: string \| undefined }) => void` | Pure post-download notification callback fired after the built-in download completes for this image (return value ignored; intended for state sync and lossless analytics; suppressed if `beforeDownload` vetoes). |

### Image Methods

Access instance methods via `ref` (`ImageInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `showPreview` | `() => void` | Programmatically requests opening the preview for this thumbnail. |

### ImagePreview Props

Import `ImagePreview` from the `image` subpath or access `Image.Preview`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `src` | Source URL of the previewed image (plain string; may be omitted when `resolveUrl` resolves the preview URL on open). | `string` | - |
| `resolveUrl` | Dynamic URL resolver for previewing and downloading (`{ src, action }`, where `action` is `'preview' \| 'download'`); resolves `'preview'` on open (automatically reusing the resolved URL across close/reopen cycles and retrying once on `<img>` load error), and resolves `'download'` on demand when the download action is clicked. | `(context: { src?: string; action: 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | - |
| `beforeDownload` | Async pre-download guard for the toolbar download button; locks and disables the download button while pending, and aborts default downloading without firing `onDownload` if `false` is returned or the `Promise` rejects. | `(context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | - |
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
| `onDownload` | `(context: { url: string \| undefined }) => void` | Pure post-action notification fired with `{ url }` after built-in downloading executes (for lossless analytics; skipped when `beforeDownload` returns `false` or rejects). |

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

Use `ImagePreviewGroup` or `Image.PreviewGroup`. In addition to the group props below, it inherits zoom, toolbar, gesture, and mounting props from `ImagePreview`. Image indices are 0-based (while the built-in indicator text displays human 1-based `{index + 1} / {length}`); when an updated image list makes controlled `value` out of range, the group displays the closest available image and requests its index.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `images` | Explicit list of image URLs; when omitted, grouped `Image` thumbnails register automatically in DOM order. | `readonly string[]` | - |
| `value` | Controlled 0-based active image index. | `number` | - |
| `defaultValue` | Initial uncontrolled 0-based active image index. | `number` | `0` |
| `loop` | Enables wraparound navigation between the first and last images. | `boolean` | `false` |
| `open` | Controlled open state of the group viewer. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled open state of the group viewer. | `boolean` | `false` |
| `resolveUrl` | Group-level dynamic URL resolver receiving `{ src, index, action }` (0-based `index`, `action`: `'preview' \| 'download'`); child `Image` entries with their own `resolveUrl` take precedence over the group-level resolver. | `(context: { src?: string; index: number; action: 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | - |
| `beforeDownload` | Group-level async pre-download guard receiving `{ url, index }` (0-based `index`); child `Image` `beforeDownload` takes precedence when registered, aborting default download and skipping `onDownload` on `false` or rejection. | `(context: { url: string \| undefined; index: number }) => boolean \| void \| Promise<boolean \| void>` | - |

### ImagePreviewGroup Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Grouped `Image` thumbnails and surrounding content. |
| `indicator` | `(info: { index: number; length: number }) => ReactNode` | Customizes the page indicator, receiving 0-based `index` and `length`. |
| `actions` | `(info: { url: string \| undefined; index: number }) => ReactNode` | Custom toolbar actions receiving the current effective image `url` and 0-based `index`. |
| `extra` | `(info: { url: string \| undefined; index: number }) => ReactNode` | Custom extra overlay content receiving the current effective image `url` and 0-based `index`. |
| `closeIcon` | `ReactNode` | Custom close button icon. |

### ImagePreviewGroup Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(index: number, previousIndex: number) => void` | Runs with `(index, previousIndex)`; across consecutive requests, `previousIndex` tracks the last requested index until controlled `value` updates. |
| `onOpenChange` | `(open: boolean) => void` | Fires when group viewer visibility requests a change. |
| `onLongPress` | `(index: number) => void` | Fires on touch long-press with the 0-based image `index`. |
| `onDownload` | `(context: { url: string \| undefined; index: number }) => void` | Pure post-download notification fired with `{ url, index }` (0-based `index`) after toolbar download completes (both child `Image` `onDownload` and group `onDownload` are notified). |

### ImagePreviewGroup Methods

Access group controls via `ref` (`ImagePreviewGroupInstance`), which also includes all zoom, rotation, reset, and fullscreen methods from `ImagePreviewInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `(index?: number) => void` | Opens the group viewer, optionally targeting a 0-based image `index` (defaults to `0`). |
| `close` | `() => void` | Closes the group viewer. |
| `prev` | `() => void` | Moves to the previous image in the group. |
| `next` | `() => void` | Moves to the next image in the group. |
| `to` | `(index: number) => void` | Jumps to the specified 0-based image `index`. |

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
  type ImageInstance,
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
export type ImagePreviewActionName = | "prev" | "next" | "fullScreen" | "rotateLeft" | "rotateRight" | "originalSize" | "zoomOut" | "zoomIn" | "download" | "close"
export type ImagePreviewActionInstance = HTMLButtonElement
export type ImagePreviewUserOptions = ImagePreviewOptions | string | readonly string[]
```

## FAQ

### Dynamic presigned URLs (`resolveUrl`) and download guards (`beforeDownload` / `onDownload`)

For private object storage (OSS / S3 / MinIO presigned URLs or `fileKey`-only records), `Image`, `ImagePreview`, `ImagePreviewGroup`, and `previewImage` cleanly separate plain URL fields, on-demand URL resolution, async pre-action guards, and post-action analytics notifications:

1. **Keep `src` and `previewSrc` pure**: `src` and `previewSrc` always remain plain strings (`string | undefined`) so serializable form or list JSON never needs embedded functions.
2. **Action-scoped `resolveUrl` resolution, automatic URL reuse, and single 403 self-healing**:
   - **With an initial short-lived `src`**: Thumbnails render `src` immediately with zero extra network calls, automatically calling `resolveUrl({ src, action: 'thumbnail' })` once to refresh only if `<img>` fails (such as an expired 403 signature) before falling back to `fallbackSrc` or the error state.
   - **Without an initial `src` (`fileKey`-only)**: Thumbnails resolve `resolveUrl({ src: undefined, action: 'thumbnail' })` on mount (or when entering the viewport via `IntersectionObserver` when `lazy` is `true`), keeping the loading placeholder visible until resolved.
   - **Preview URL reuse and separate `'download'` signing**: Opening the lightbox resolves `action: 'preview'`, automatically reusing the resolved preview URL across repeated close/reopen cycles (hitting browser image cache) and retrying `action: 'preview'` once if stage `<img>` fails (e.g., 403 expiry); clicking the built-in download button resolves `action: 'download'` on demand to obtain a fresh download URL (e.g., `Content-Disposition: attachment`).
3. **Decoupled `beforeDownload` guard, cross-origin download caveat, and `onDownload` analytics event**:
   - `beforeDownload` accepts `boolean | void | Promise<boolean | void>`. While a returned `Promise` is awaited, the toolbar download button automatically locks (`disabled`) to prevent duplicate clicks. Returning `false` or rejecting aborts the built-in `<a>` download and **does not** emit `onDownload`—ideal for permission checks or custom `fetch` Blob / JSBridge download takeovers.
   - **Cross-origin `<a download>` browser limitation**: Browsers ignore the `download` attribute on cross-origin URLs unless the server responds with `Content-Disposition: attachment` (the built-in programmatic anchor sets `target="_blank"` so fallback navigation never replaces the current page). When serving cross-origin OSS / CDN images without `Content-Disposition: attachment`, fetch the URL as a `Blob` inside `beforeDownload`, save via `URL.createObjectURL`, and return `false`.
   - `onDownload` fires strictly after built-in downloading executes, receiving `{ url }` (or `{ url, index }` in `ImagePreviewGroup` and `previewImage`) with its return value ignored for zero-false-positive analytics tracking.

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

### `ImagePreviewGroup` indexing and styling

`value` and `defaultValue` on `ImagePreviewGroup` (and multi-image `previewImage`) are **0-based** (`0` denotes the first image, while the built-in indicator displays `{index + 1} / {length}`). Imperative `open(index = 0)` and `to(index)` on `ref` (`ImagePreviewGroupInstance`) use the same 0-based indexing and ignore out-of-range or non-integer values; `prev()` and `next()` wrap between `0` and `length - 1` when `loop` is enabled. User navigation invokes `onChange(index)` followed by `onChange(index, previousIndex)`, whereas external updates to controlled `value` do not fire `onChange`. Touch long-press invokes `onLongPress(index)`, and the `indicator` render prop receives `{ index, length }`.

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
| `--c-image-preview-action-background-color`          | `transparent`                                                           | `background-color`                       |
| `--c-image-preview-action-background-color-disabled` | `transparent`                                                           | `background-color`                       |
| `--c-image-preview-color-action-disabled-text`             | `var(--c-sys-color-content-decorative)`                                                 | `color`                                  |
| `--c-image-preview-action-background-color-hover`    | `var(--c-color-neutral-2)`                                              | `background-color`                       |
| `--c-image-preview-color-action-hover-text`                | `var(--c-sys-color-content-brand)`                                      | `color`                                  |
| `--c-image-preview-color-action-text`                      | `var(--c-color-neutral-8)`                                              | `color`                                  |
| `--c-image-preview-close-button-background-color`       | `rgba(0, 0, 0, 0.5)`                                                    | `background`                             |
| `--c-image-preview-close-button-text-color`                   | `var(--c-color-white)`                                                  | `color`                                  |
| `--c-image-preview-loading-background-color`         | `#232324`                                                               | `background-color`                       |
| `--c-image-preview-color-loading-text`                     | `var(--c-sys-color-content-brand)`                                      | `color`                                  |
| `--c-image-preview-color-scale-value-text`                 | `var(--c-color-white)`                                                  | `color`                                  |
| `--c-image-preview-toolbar-background-color`         | `var(--c-sys-color-surface-default)`                                                   | `background-color`                       |
| `--c-image-preview-font-size-action`                       | `14px`                                                                  | `font-size`                              |
| `--c-image-preview-font-size-loading`                      | `18px`                                                                  | `font-size`                              |
| `--c-image-preview-margin-action-right`                    | `var(--c-spacing-none)`                                                 | `margin-inline-end`                      |
| `--c-image-preview-overlay-background-color`               | `var(--c-color-overlay-bg)`                                             | `background-color`                       |
| `--c-image-preview-padding-action-content`                 | `13px`                                                                  | `padding`                                |
| `--c-image-preview-close-button-right`               | `36px`                                                                  | `inset-inline-end`                       |
| `--c-image-preview-close-button-top`                 | `36px`                                                                  | `top`                                    |
| `--c-image-preview-position-toolbar-bottom`                | `46px`                                                                  | `bottom`                                 |
| `--c-image-preview-close-button-width`                   | `32px`                                                                  | `height`, `line-height`, `width`         |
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
| `--c-image-title-text-color-footer-outer`                  | `var(--c-sys-color-content-primary)`                                                 | `color`                                  |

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
