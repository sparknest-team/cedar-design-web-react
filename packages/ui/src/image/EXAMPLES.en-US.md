## Basic examples

### Basic usage

<demo src="__demos__/ImageThumbnailDemo.en-US.tsx"></demo>

## Image presentation and states

### Fit Mode

<demo src="__demos__/Fit.en-US.tsx"></demo>

### Captions and additional content

<demo src="__demos__/Caption.en-US.tsx"></demo>

### Error

<demo src="__demos__/ErrorState.en-US.tsx"></demo>

### Loader

<demo src="__demos__/Loading.en-US.tsx"></demo>

### Lazy

The browser schedules lazy image loading. A failed source falls back once.

<demo src="__demos__/LazyAndFallback.en-US.tsx"></demo>

## Preview entries and groups

### Disable Preview

<demo src="__demos__/DisablePreview.en-US.tsx"></demo>

### Preview Entry

<demo src="__demos__/PreviewEntry.en-US.tsx"></demo>

### Component Preview

<demo src="__demos__/ImagePreviewDemo.en-US.tsx"></demo>

### Imperative Preview

<demo src="__demos__/Imperative.en-US.tsx"></demo>

### Preview Group

The group numbers its child images in order. Click the second thumbnail to start at image 2.

<demo src="__demos__/RegisteredGroup.en-US.tsx"></demo>

### Component Preview Group

Pass a URL list through images. Image numbering starts at 1.

<demo src="__demos__/ImageGalleryDemo.en-US.tsx"></demo>

## Preview customization and interaction

### Ripple

<demo src="__demos__/RippleInline.en-US.tsx"></demo>

### Overlay Closable

<demo src="__demos__/OverlayClose.en-US.tsx"></demo>

### Hide Footer Never

<demo src="__demos__/KeepFooter.en-US.tsx"></demo>

### Preview Features

<demo src="__demos__/CustomPreview.en-US.tsx"></demo>

### Fullscreen and download

<demo src="__demos__/ImageDisplayActions.en-US.tsx"></demo>

### Presentation

<demo src="__demos__/Presentation.en-US.tsx"></demo>

### Preview Popup Container

The preview mounts inside the example's container.

<demo src="__demos__/PopupContainer.en-US.tsx"></demo>

## Lifecycle

### Track Lifecycle

<demo src="__demos__/ImageGroupLifecycle.en-US.tsx"></demo>

### Controller Lifecycle

<demo src="__demos__/ImageInteractionLifecycle.en-US.tsx"></demo>

## Retained handles

### Call a preview handle after unmount

Save the handle and unmount the preview. Opening with the saved handle leaves the request count at zero. Mount and open a new preview to send a request.

<demo src="./__demos__/ImagePreviewRetainedHandle.en-US.tsx"></demo>
