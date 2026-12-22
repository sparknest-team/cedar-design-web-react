24-column Flex layout. `Row` manages gutters and alignment; `Col` manages spans, offsets, ordering, and breakpoints. Use `Grid` for CSS Grid collapse and suffix items.

> **Choosing a layout**
>
> - `Grid` + `GridItem`: Use for form columns and card grids with consistent column widths, spans, responsive column counts, or collapsed rows and suffix items.
> - `Row` + `Col`: Use for 24-column Flex layouts that need horizontal/vertical alignment, wrapping control, fixed and flexible widths together, or responsive ordering. `Row` controls the row; `Col` controls width, offset, and order.
> - `Space`: Use for simple groups of buttons, tags, or text that only need spacing, direction, and alignment. Use native Flex for more flexible width allocation.

Horizontal and vertical gutters both default to 16px (`gutter={[16, 16]}`). An explicit number or responsive object sets only the horizontal gutter. Use a tuple for both axes, or `gutter={0}` to remove spacing.

## Basic examples

### 24-column layout

Fill a row with three columns.

<demo src="./__demos__/RowBasic.en-US.tsx"></demo>

## Layout and arrangement

### Two-axis and responsive gutters

`Row` resolves responsive `gutter` with JavaScript `matchMedia`, using `xs` for SSR and synchronizing the viewport after mounting. `Col` uses CSS media queries: SSR already emits all configured classes without waiting for measurement. Breakpoints use viewport width: `xs` is the base; `sm` ≥576, `md` ≥768, `lg` ≥992, `xl` ≥1200, and `xxl` ≥1600px. Only configured fields override earlier values. `offset` starts at the logical inline edge and mirrors in RTL. `order` affects visual positioning while preserving DOM, keyboard, and assistive technology reading order.

`span`, `offset`, and their breakpoint fields accept integers from 0 through 24. A zero `span` hides the column; `offset={24}` shifts it by a full row width. `order` accepts finite integers, including negative values and values above 24, subject to browser CSS `order` computation. `gutter` accepts finite nonnegative numbers, six-breakpoint objects, or exactly two entries `[horizontal, vertical]`. Development diagnostics report unknown breakpoints, invalid numbers, and enum values. Invalid `span` falls back to 24; invalid `offset` / `order` is ignored; breakpoint objects retain valid fields; invalid `gutter` components fall back to zero.

<demo src="./__demos__/RowGutters.en-US.tsx"></demo>

### Horizontal and vertical alignment

Control main-axis and cross-axis alignment independently with `justify` and `align`.

<demo src="./__demos__/RowAlignment.en-US.tsx"></demo>

### Wrapping and plain container mode

Switch `wrap` and plain container `div` mode to inspect gutters and column sizing.

<demo src="./__demos__/RowColDemo.en-US.tsx"></demo>

### Nested rows and isolated gutters

A nested row owns its gutter while the outer columns keep theirs.

<demo src="./__demos__/RowNested.en-US.tsx"></demo>

### Layout Lab

Compare cross-axis alignment, main-axis distribution, wrapping, and gutters using identical content.

<demo src="./__demos__/RowLayout.en-US.tsx"></demo>
