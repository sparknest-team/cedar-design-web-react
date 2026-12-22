Divide an area into two resizable panels, supporting controlled sizing via `size` and `onSizeChange`.

## Basic examples

### Basic usage

Drag the handle to resize the navigation panel. It starts at half the width, with an `80px` minimum. In horizontal RTL layouts it sits on the right. Tab to the handle and use the arrow keys for `10px` steps, Shift for `50px` steps, or Home and End to reach either limit.

<demo src="./__demos__/SplitBasic.en-US.tsx"></demo>

## Layout and arrangement

### Nested

Nest a vertical split (`orientation="vertical"`) inside a horizontal split to create multi-pane layouts.

<demo src="./__demos__/SplitNestedLayout.en-US.tsx"></demo>
