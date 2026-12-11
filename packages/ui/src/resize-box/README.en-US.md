# Panel size

Drag the right edge or focus it and use the arrow keys. Hold Shift for 50-pixel steps. Home sets the size to zero.

## Dimensions and events

Width and height use CSS pixels under the element's box model. Pair a controlled dimension with `onWidthChange` or `onHeightChange`. Each physical edge has a focusable spinbutton and a localized pixel value. Pass an empty `directions` array to remove the handles. The left and right edges keep their meaning in RTL.

During dragging, `onMovingStart(event)` announces the start, `onMoving({ width, height }, event)` reports requested dimensions and `onMovingEnd(event)` signals release or cancellation. Keyboard changes emit dimension updates. Use `resizeTrigger(direction)` for custom handle content or `resizeTriggerIcon(direction)` for just the icon.
