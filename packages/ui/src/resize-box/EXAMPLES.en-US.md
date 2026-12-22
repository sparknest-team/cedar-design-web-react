Resize a container by moving its edge handles or adjusting them with the keyboard.

## Basic examples

### Basic usage

Basic usage of `ResizeBox`. Set `directions` to specify which physical edges (`left`, `right`, `top`, `bottom`) can be resized.

<demo src="./__demos__/ResizeBoxBasic.en-US.tsx"></demo>

## Layout and arrangement

### Layout

Use resizable sidebars inside `Layout` so the adjacent content area adapts to the remaining space.

<demo src="./__demos__/ResizeBoxLayout.en-US.tsx"></demo>

## Interaction and control

### Controlled

Controlled dimensions follow CSS `box-sizing`: `border-box` includes borders and padding, while `content-box` measures only the content area. Pair `width` and `height` with `onWidthChange` and `onHeightChange` to control resizing.

<demo src="./__demos__/ResizeBoxControlled.en-US.tsx"></demo>

### Custom Triggers

Focusable handles expose a `spinbutton` for finite nonnegative pixel dimensions without a fixed upper bound (`aria-valuemin` is `0`, with no fictitious `aria-valuemax`). Labels and pixel announcements follow `Locale` / `ConfigProvider`, while mouse and touch pointers keep physical-edge resizing.

Focus a handle and press Up or Down for 10px steps, Shift or PageUp/PageDown for 50px, or Home to shrink to zero; left and right handles also accept Left and Right arrows. Use `resizeTrigger` or `resizeTriggerIcon` to customize handle content for each direction.

<demo src="./__demos__/ResizeBoxCustom.en-US.tsx"></demo>
