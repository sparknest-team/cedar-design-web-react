Pagination controls for navigating paged data with page-size selection, page jumpers, and container-responsive layout.

## Basic examples

### Basic and two-way binding

<demo src="./__demos__/PaginationDemo.en-US.tsx"></demo>

## Appearance and states

### Five sizes and elevation

<demo src="./__demos__/Sizes.en-US.tsx"></demo>

### Disabled and hide on single page

<demo src="./__demos__/Disabled.en-US.tsx"></demo>

## Pagination modes and information

### Simple mode

Simple and compact layouts use the current-page field to jump. Custom page items, ellipsis content, and jumper affixes apply in full mode.

<demo src="./__demos__/Simple.en-US.tsx"></demo>

### Page window and ellipsis

Tab to a page or ellipsis button and press Enter or Space. The current page carries `aria-current="page"`, and the ellipsis button jumps across pages.

<demo src="./__demos__/PageWindow.en-US.tsx"></demo>

### Totals, page sizes and jumpers

Enter a page and press Enter or leave the field to jump. Out-of-range integers go to the nearest valid page, and invalid input restores the current page.

Use `pageSizeProps.placement` for the page-size selector popup placement (defaulting to `bottom-start`). Positioning adjusts automatically when space is limited without changing pagination layout.

<demo src="./__demos__/AuxiliaryControls.en-US.tsx"></demo>

## Page size, navigation and buttons

### Custom page buttons and styles

<demo src="./__demos__/CustomButtons.en-US.tsx"></demo>

## Responsive layout and data changes

### Container width and compact layout

At or below `compactBreakpoint`, the page list collapses while the page-size selector stays available. Set `responsive={false}` to keep the full page list.

Pagination inherits the nearest `dir="ltr|rtl"`, supporting runtime changes and local overrides; default step icons follow reading direction while custom render functions control their own direction.

<demo src="./__demos__/Responsive.en-US.tsx"></demo>

### Data changes and auto adjustment

With `autoAdjust`, changing the page size or total count keeps the first visible item in view when possible. An empty result returns to page 1, and in controlled mode the parent receives the page update.

<demo src="./__demos__/DataChanges.en-US.tsx"></demo>

### Full feature controls

<demo src="./__demos__/FullFeatures.en-US.tsx"></demo>
