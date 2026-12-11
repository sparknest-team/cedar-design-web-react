## Image API

Import `Image`, `ImagePreview`, `ImagePreviewGroup`, `previewImage`, and their types from `@cedar-design/ui-react/image`. The stylesheet is `@cedar-design/ui-react/image/style`.

### Image Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | - | Thumbnail image source URL. |
| `previewSrc` | `string` | - | High-resolution image URL shown in the preview viewer; falls back to `src` when omitted. |
| `fallbackSrc` | `string` | - | Fallback image URL loaded when the primary `src` fails. |
| `alt` | `string` | - | Accessible alternative text for the image. |
| `width` | `string \| number` | - | Thumbnail container width. |
| `height` | `string \| number` | - | Thumbnail container height. |
| `objectFit` | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'fill'` | CSS `object-fit` mode for the thumbnail image. |
| `objectPosition` | `string` | `'50% 50%'` | CSS `object-position` aligning image content inside its box. |
| `radius` | `string \| number` | `0` | Corner border radius of the thumbnail. |
| `lazy` | `boolean` | `false` | Defers loading offscreen thumbnail images when `true`. |
| `imgProps` | `ImgHTMLAttributes<HTMLImageElement>` | - | Native attributes forwarded to the thumbnail `img` element. |
| `description` | `string` | - | Caption text rendered in the thumbnail footer. |
| `loadDescription` | `string` | - | Caption text displayed while the thumbnail is loading. |
| `hideFooter` | `boolean \| 'never'` | `false` | Hides the caption footer, or passes `'never'` to keep it visible unconditionally. |
| `footerPosition` | `'inner' \| 'outer'` | `'inner'` | Places the footer overlay inside the image box (`'inner'`) or below it (`'outer'`). |
| `footerClass` | `PopupClassValue` | - | Additional class names applied to the footer bar. |
| `showLoader` | `boolean` | `false` | Shows the built-in loading indicator while loading. |
| `ripple` | `boolean` | `false` | Enables ripple feedback on interactive thumbnails. |
| `block` | `boolean` | `true` | Displays the thumbnail wrapper as a block-level box. |
| `previewDisabled` | `boolean` | `false` | Disables opening the preview viewer on thumbnail activation. |
| `open` | `boolean` | - | Controlled visibility of the standalone preview viewer. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled visibility of the standalone preview viewer. |
| `popupContainer` | `PopupContainer` | - | Mount target for the preview overlay. |
| `previewedImgProps` | `ImgHTMLAttributes<HTMLImageElement>` | - | Native attributes forwarded to the previewed `img` element. |
| `previewProps` | `Partial<ImagePreviewProps>` | - | Additional viewer options forwarded to the embedded `ImagePreview`. |

### Image Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `placeholder` | `ReactNode` | Custom placeholder content shown before the image finishes loading. |
| `loader` | `ReactNode` | Custom loading indicator node. |
| `error` | `ReactNode` | Custom fallback content rendered upon load failure. |
| `errorIcon` | `ReactNode` | Custom icon inside the default error state. |
| `extra` | `ReactNode` | Extra action content rendered in the thumbnail footer. |
| `previewActions` | `ReactNode` | Extra action nodes appended to the standalone preview toolbar. |

### Image Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fires when standalone preview visibility is requested to change. |
| `onLoad` | `(event: SyntheticEvent<HTMLImageElement>) => void` | Fires when the thumbnail image loads successfully. |
| `onError` | `(event: SyntheticEvent<HTMLImageElement>) => void` | Fires when the thumbnail image fails to load. |

### Image Instance Methods

Access instance methods via `ref` (`ImageInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `showPreview` | `() => void` | Programmatically requests opening the preview for this thumbnail. |

### ImagePreview Props

Import `ImagePreview` from the `image` subpath or access `Image.Preview`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | - | Source URL of the previewed image. |
| `open` | `boolean` | - | Controlled open state of the viewer. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled open state. |
| `popupContainer` | `PopupContainer` | - | Portal mount target (selector, element, or `false` for inline mounting). |
| `interaction` | `'auto' \| 'touch' \| 'desktop'` | `'auto'` | Selects gesture and toolbar interaction mode. |
| `showToolbar` | `boolean` | `true` | Shows or hides the action toolbar. |
| `actionsLayout` | `ImagePreviewActionName[]` | - | Selects and orders built-in toolbar actions. |
| `defaultScale` | `number` | `1` | Initial zoom scale when opened (positive number). |
| `minScale` | `number` | `0.5` | Minimum zoom scale (positive number). |
| `maxScale` | `number` | `8` | Maximum zoom scale (positive number). |
| `scaleStep` | `number` | `0.5` | Zoom increment/decrement step (positive number). |
| `wheelZoom` | `boolean` | - | Enables mouse-wheel zooming. |
| `keyboard` | `boolean` | - | Enables keyboard shortcuts while open. |
| `draggable` | `boolean` | `true` | Allows dragging to pan the previewed image. |
| `keepDragOffset` | `boolean` | `false` | Retains drag pan offset across scale resets and image switches. |
| `imagePreventDefault` | `boolean` | `false` | Prevents default browser actions on the previewed image. |
| `lockScroll` | `boolean` | `true` | Locks document scrolling while the preview is open. |
| `closable` | `boolean` | `true` | Shows the close control button. |
| `escToClose` | `boolean` | `true` | Closes the preview when `Escape` is pressed. |
| `overlayClosable` | `boolean` | `true` | Closes the preview when clicking the backdrop. |
| `previewedImgProps` | `ImgHTMLAttributes<HTMLImageElement>` | - | Native attributes forwarded to the stage `img` element. |

### ImagePreview Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `image` | `(props: ImagePreviewImageSlotProps) => ReactNode` | Customizes stage image rendering, receiving transform state, `src`, and `previewedImgProps`. |
| `actions` | `ReactNode` | Custom action nodes appended to the toolbar. |
| `closeIcon` | `ReactNode` | Custom icon inside the close button. |
| `overlay` | `ReactNode` | Custom backdrop overlay node. |
| `extra` | `ReactNode` | Extra content rendered inside the preview layer. |

### ImagePreview Event Callbacks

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

### ImagePreview Instance Methods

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

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` | `readonly string[]` | - | Explicit list of image URLs; when omitted, grouped `Image` thumbnails register automatically in DOM order. |
| `value` | `number` | - | Controlled 1-based active image number. |
| `defaultValue` | `number` | `1` | Initial uncontrolled 1-based active image number. |
| `loop` | `boolean` | `false` | Enables wraparound navigation between the first and last images. |
| `open` | `boolean` | - | Controlled open state of the group viewer. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled open state of the group viewer. |

### ImagePreviewGroup Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Grouped `Image` thumbnails and surrounding content. |
| `indicator` | `(info: { imageNumber: number; length: number }) => ReactNode` | Customizes the page indicator, receiving 1-based `imageNumber` and `length`. |
| `actions` | `(info: { url: string \| undefined }) => ReactNode` | Custom toolbar actions receiving the current image `url`. |
| `extra` | `(info: { url: string \| undefined }) => ReactNode` | Custom extra overlay content receiving the current image `url`. |
| `closeIcon` | `ReactNode` | Custom close button icon. |

### ImagePreviewGroup Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: number) => void` | Runs first on image selection requests with the next 1-based image number. |
| `onChange` | `(value: number, previous: number) => void` | Runs after `onValueChange` with `(next, previous)`; across consecutive requests, `previous` tracks the last requested number until controlled `value` updates. |
| `onOpenChange` | `(open: boolean) => void` | Fires when group viewer visibility requests a change. |
| `onLongPress` | `(imageNumber: number) => void` | Fires on touch long-press with the 1-based `imageNumber`. |

### ImagePreviewGroup Instance Methods

Access group controls via `ref` (`ImagePreviewGroupInstance`), which also includes all zoom, rotation, reset, and fullscreen methods from `ImagePreviewInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `(imageNumber?: number) => void` | Opens the group viewer, optionally targeting a 1-based `imageNumber`. |
| `close` | `() => void` | Closes the group viewer. |
| `prev` | `() => void` | Moves to the previous image in the group. |
| `next` | `() => void` | Moves to the next image in the group. |
| `to` | `(imageNumber: number) => void` | Jumps to the specified 1-based `imageNumber`. |

### Programmatic API

| Method | Signature | Description |
| --- | --- | --- |
| `Image.preview` | `(options: UserImagePreviewOptions) => ImagePreviewHandle` | Opens a programmatic preview in the browser using `src`, `images`, or `ImagePreviewOptions` (supporting the same multi-image selection callbacks), returning a control handle. |
| `previewImage` | `(options: UserImagePreviewOptions) => ImagePreviewHandle` | Standalone function alias equivalent to `Image.preview`. |
