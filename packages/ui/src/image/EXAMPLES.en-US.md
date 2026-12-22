Display images with built-in loading placeholders, error fallbacks, captions, and standalone or grouped lightbox previews.

## Basic examples

### Basic usage

Set `src` and `width` to render an image with built-in preview support.

<demo src="./__demos__/ImageThumbnailDemo.en-US.tsx"></demo>

## Image presentation and states

### Fit Mode

Use `objectFit` with `width` and `height` to control how the image fits its container.

<demo src="./__demos__/Fit.en-US.tsx"></demo>

### Captions and additional content

Compare caption (`title`, `description`, `footerPosition`) and `extra` placement independently of previews, loading, and failures.

<demo src="./__demos__/Caption.en-US.tsx"></demo>

### Error

Display the default error state when loading fails, or customize fallback content via `error`.

<demo src="./__demos__/ErrorState.en-US.tsx"></demo>

### Loader

Use `showLoader` for the built-in loading indicator, or customize loading and progressive placeholders via `loader`.

<demo src="./__demos__/Loading.en-US.tsx"></demo>

### Lazy

Use `lazy` for native `loading="lazy"` and `fallbackSrc` to fall back once when the primary source fails.

<demo src="./__demos__/LazyAndFallback.en-US.tsx"></demo>

## Preview entries and groups

### Disable Preview

Disable image preview activation with `previewDisabled`.

<demo src="./__demos__/DisablePreview.en-US.tsx"></demo>

### Preview Entry

Configure embedded preview with `previewSrc`, controlled `open` / `onOpenChange`, and `previewProps`.

<demo src="./__demos__/PreviewEntry.en-US.tsx"></demo>

### Component Preview

Preview configuration with controlled `open`, `onOpenChange`, and `src`.

<demo src="./__demos__/ImagePreviewDemo.en-US.tsx"></demo>

### Imperative Preview

<demo src="./__demos__/Imperative.en-US.tsx"></demo>

### Preview Group

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Previous/next preview navigation, horizontal keys, and swipes follow reading direction without reversing the value array. Direction changes cancel unfinished gestures while preserving the current image, zoom, and rotation. Image indices retain LTR numeric display.

<demo src="./__demos__/RegisteredGroup.en-US.tsx"></demo>

### Component Preview Group

Preview configuration with controlled `open`, `onOpenChange`, `value`, `onValueChange`, `images`, and `loop={false}`.

<demo src="./__demos__/ImageGalleryDemo.en-US.tsx"></demo>

## Preview customization and interaction

### Ripple

Enable ripple feedback with `ripple` and render inline thumbnails with `block={false}`.

<demo src="./__demos__/RippleInline.en-US.tsx"></demo>

### Overlay Closable

Configure `previewProps.overlayClosable` to control whether clicking the backdrop closes the preview.

<demo src="./__demos__/OverlayClose.en-US.tsx"></demo>

### Hide Footer Never

Set `hideFooter="never"` to keep the footer visible even when loading fails.

<demo src="./__demos__/KeepFooter.en-US.tsx"></demo>

### Preview Features

Customize the close icon, indicator, and toolbar actions on `ImagePreviewGroup`.

<demo src="./__demos__/CustomPreview.en-US.tsx"></demo>

### Presentation

Configure dimensions, corner radius, and alignment via `width`, `height`, `radius`, and `objectPosition`.

<demo src="./__demos__/Presentation.en-US.tsx"></demo>

### Preview Popup Container

Mount the preview overlay inside a specific container via `previewProps.popupContainer`.

<demo src="./__demos__/PopupContainer.en-US.tsx"></demo>

## Lifecycle

### Track Lifecycle

Preview group configuration with `open`, `onOpenChange`, `value`, `onValueChange`, `images`, `loop`, and custom `actions`.

<demo src="./__demos__/ImageGroupLifecycle.en-US.tsx"></demo>

### Controller Lifecycle

Preview configuration with `open`, `onOpenChange`, `src`, `interaction="touch"`, and `keyboard={true}`.

<demo src="./__demos__/ImageInteractionLifecycle.en-US.tsx"></demo>
