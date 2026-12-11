## Basic examples

### Basic usage

Tab to the viewport and scroll with the arrow or page keys.

<demo src="./__demos__/ScrollbarDemo.en-US.tsx"></demo>

## Appearance and states

### Scrollbar type and viewport

Scroll the content horizontally and vertically to follow the tracks.

<demo src="./__demos__/ScrollbarType.en-US.tsx"></demo>

## Lifecycle and boundaries

### Thumb drag lifecycle

Deactivate the viewport during a drag, then reactivate it and start a fresh gesture.

<demo src="./__demos__/ScrollbarThumbLifecycle.en-US.tsx"></demo>

### Resize the viewport

Drag the thumb or click the track to change position. Resizing the viewport ends the active drag.

<demo src="./__demos__/ScrollbarDrag.en-US.tsx"></demo>

### Consumer scroll coordinates

Jump and reset using native coordinates. In RTL, horizontal coordinates follow the browser.

<demo src="./__demos__/ScrollbarCoordinates.en-US.tsx"></demo>

### Visibility and retained commands

This example uses React 19.2 Activity. Remember the handle, hide or unmount the viewport, and try a saved command. Show the retained viewport to use that handle again.

<demo src="./__demos__/ScrollbarLifecycle.en-US.tsx"></demo>
