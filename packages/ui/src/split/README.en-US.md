# Split

Drag the separator or focus it and press an arrow key. Hold Shift for 50-pixel steps. Home and End move to the permitted bounds. Numeric ratios and percentage strings emit ratios. Pixel sizes emit pixel strings. Use size with onSizeChange for controlled state or defaultSize for local state.

Pass the panes as `first` and `second`. With `orientation="vertical"`, the first pane is above the second and the up and down arrow keys adjust its size. In horizontal layouts the growth direction follows the reading direction. Use `ariaLabel` to name the separator. Native root attributes apply to the element selected by `component`.

The `min` and `max` bounds can mix pixels and ratios. The range tracks the container size. If the bounds cross, the minimum takes precedence within the available space. Dragging calls `onMoveStart`, `onMoving` and `onMoveEnd`. Changing the direction or bounds, or disabling the component, ends the active drag. Use `resizeTrigger` for custom handle content or `resizeTriggerIcon` for its icon.
