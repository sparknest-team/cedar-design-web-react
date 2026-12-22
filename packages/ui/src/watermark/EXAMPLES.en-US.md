Overlay repeated text or image watermarks on a page or local region. The component automatically reacts to prop and theme changes without manual refreshing.

## Basic examples

### Basic usage

Set a text watermark with `content` and pass the covered content as `children`. Updating text or color regenerates the watermark; the overlay does not block pointer interactions, and toggling visibility keeps a single watermark layer.

<demo src="./__demos__/RepeatingWatermark.en-US.tsx"></demo>

## Content and presentation

### Multiline

Pass an array of strings to `content` to render a multiline text watermark.

<demo src="./__demos__/WatermarkMultiline.en-US.tsx"></demo>

### Image

`image` takes precedence over `content`; if image loading fails, `onError` fires with `source="image"` and the watermark falls back to `content` text automatically while keeping a single overlay layer.

<demo src="./__demos__/WatermarkFallback.en-US.tsx"></demo>

### Fullscreen

Enable `fullscreen` to cover the entire viewport without intercepting pointer events; exiting returns the watermark to the local container while `children` remain in place. Repeated toggles never accumulate layers, and unmounting cleans up the instance overlay.

<demo src="./__demos__/WatermarkFullscreen.en-US.tsx"></demo>

## Customization and slots

### Custom

Adjust rotation, gap, offset, font settings, repetition, and row staggering.

<demo src="./__demos__/WatermarkGeometry.en-US.tsx"></demo>
