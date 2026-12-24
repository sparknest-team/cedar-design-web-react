CSS Grid columns, spans, gaps, collapse, and suffix items. Use Row / Col for 24-column Flex layouts.

> **Choosing a layout**
>
> - Grid + GridItem: Use for form columns and card grids with consistent column widths, spans, responsive column counts, or collapsed rows and suffix items.
> - Row + Col: Use for 24-column Flex layouts that need horizontal/vertical alignment, wrapping control, fixed and flexible widths together, or responsive ordering. Row controls the row; Col controls width, offset, and order.
> - Space: Use for simple groups of buttons, tags, or text that only need spacing, direction, and alignment. Use native Flex for more flexible width allocation.

## Basic examples

### Columns, spans and offsets

<demo src="./__demos__/GridBasic.en-US.tsx"></demo>

## Layout and arrangement

### Responsive columns, gaps and spans

Breakpoints use the browser viewport: `xs` is the base; `sm` ≥576, `md` ≥768, `lg` ≥992, `xl` ≥1200, and `xxl` ≥1600px. Configured values resolve downward from the largest matching breakpoint. SSR starts with `xs` and responds to the viewport after mounting. Grid collapsing and dynamic ordering are calculated after mounting. These layout containers add no keyboard shortcuts; callers supply content semantics and focusable elements. There are no public methods or dedicated theme tokens.

<demo src="./__demos__/GridResponsive.en-US.tsx"></demo>

## Customization and slots

### Collapsed rows and suffix slot

The parent owns `collapsed` and `collapsedRows`, updating the same state from both the toggle control and the suffix action. With 4 columns, collapsing to 1 row shows 3 items plus the suffix, and 2 rows show 7 items plus the suffix; expanding reveals every item alongside the suffix. A `suffix` GridItem occupies a grid track and can read `{ overflow }` via a `children` render function rather than floating above the content.

<demo src="./__demos__/GridCollapse.en-US.tsx"></demo>

## Interaction and control

### Insert, remove and reorder

The controls mutate only the local items array; removing down to empty disables removal until items are inserted again. Grid itself emits no business events for insertion or removal.

<demo src="./__demos__/GridDynamic.en-US.tsx"></demo>
