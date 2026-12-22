24-column Flex layout. `Row` manages gutters and alignment; `Col` manages spans, offsets, ordering, and breakpoints. Use `Grid` for CSS Grid collapse and suffix items.

> **Choosing a layout**
>
> - `Grid` + `Grid.Item`: Use for form columns and card grids with consistent column widths, spans, responsive column counts, or collapsed rows and suffix items.
> - `Row` + `Col`: Use for 24-column Flex layouts that need horizontal/vertical alignment, wrapping control, fixed and flexible widths together, or responsive ordering. `Row` controls the row; `Col` controls width, offset, and order.
> - `Space`: Use for simple groups of buttons, tags, or text that only need spacing, direction, and alignment. Use native Flex for more flexible width allocation.

## Basic examples

### Span and offset

Adjust `span` and `offset` and switch reading direction to verify that offsets follow logical inline start and mirror automatically in RTL.

<demo src="./__demos__/ColSpan.en-US.tsx"></demo>

## Layout and arrangement

### Flexible ratios and fixed widths

Compare a 1:2 flexible width ratio with a fixed-width column in the same row using `flex`.

<demo src="./__demos__/ColFlex.en-US.tsx"></demo>

### Responsive objects and visibility

Configure `span`, `offset`, and `order` with breakpoint descriptors. A base `span={0}` hides a column until a matching viewport breakpoint (`xs` base, `sm` ≥576, `md` ≥768, `lg` ≥992, `xl` ≥1200, `xxl` ≥1600px) overrides it.

<demo src="./__demos__/ColResponsive.en-US.tsx"></demo>

## Content and presentation

### Ordering and resetting to zero

Change `offset` and visual `order`, resetting to `0` when turned off; `order` affects visual placement while preserving DOM and keyboard order.

<demo src="./__demos__/ColOrder.en-US.tsx"></demo>
