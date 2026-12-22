Display multiple values as segments along a shared progress track with a matching legend.

## Basic examples

### Basic usage

Each item's `value` in `items` is measured against `max`, and `showText` displays the summed percentage.

<demo src="./__demos__/ProgressGroupBasic.en-US.tsx"></demo>

## Appearance and states

### Progress group sizes and colors

Compare segment sizes and color overrides separately from orientation, circular layouts, overflow, and keyboard interaction. Set track thickness with `size`; set a default color with `color` or override per `item`; omit all labels to hide the legend.

<demo src="./__demos__/ProgressGroupSizesColors.en-US.tsx"></demo>

## Layout and arrangement

### Orientation

Horizontal segments, highlights, and hints share the same logical origin. Vertical progress remains top to bottom; rings retain their existing angles and data order. Set `orientation="vertical"` for a vertical segmented track inside a container with an explicit height.

Built-in effects respect `prefers-reduced-motion: reduce`. Track thickness applies to both horizontal and vertical layouts; `orientation` controls linear layout only, leaving circle legend arrangement unchanged. Circle `strokeWidth` is a number in the 100×100 SVG coordinate system, not a CSS length. `renderText` is displayed even when `showText={false}`. When `item.slot` is set, `slots` uses that prefix and its `-leading`, `-label`, and `-trailing` renderers; missing dynamic entries fall back to built-in content rather than generic `item-*` entries.

The pointer can enter and remain over the tooltip; after leaving, the focused segment's tooltip returns, and Escape closes it. Tooltip content is descriptive and should not contain interactive form controls.

<demo src="./__demos__/ProgressGroupDirection.en-US.tsx"></demo>

## Content and presentation

### Circle

Set `mode="circle"` to display a segmented ring. Control the diameter with `circleSize` and ring thickness with `strokeWidth`, with status content centered inside.

<demo src="./__demos__/ProgressGroupCircular.en-US.tsx"></demo>

## Interaction and control

### Overflow Keyboard

Parent controls update `max`, `items`, and `tooltip` across both linear and circular tracks together. Toggle capacity between 100 and 200, clear or restore data, and enable or disable tooltips. Disabling tooltips removes segments from the Tab sequence, and clearing data dismisses active tooltips. Pointer hover takes precedence over keyboard focus and restores the focused segment's tooltip upon leaving.

<demo src="./__demos__/ProgressGroupDemo.en-US.tsx"></demo>

Linear and circular tracks clip cumulative segment widths at `max` in data order while legends and tooltips retain each item's original share. Non-finite and negative values normalize to zero, and invalid `max` values fall back to 100. Press Tab to focus visible segments and Escape to dismiss tooltips; use `aria-label` (or `ariaLabel`) to name the group.

Use `renderText` and `slots['item-trailing']` to customize the total display and trailing legend values. Hovering or focusing a segment highlights it and shows a tooltip; set `item.tip` to override the default label or `renderTooltip` for custom tooltip content.

<demo src="./__demos__/ProgressGroupContent.en-US.tsx"></demo>
