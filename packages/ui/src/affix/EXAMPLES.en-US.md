Pin elements within the visible area of a scroll container or viewport, commonly used for navigation, toolbars, and auxiliary actions on long pages.

## Basic examples

### Basic usage

Scroll inside the bordered area to pin the button to the top of the container.

<demo src="./__demos__/AffixDemo.en-US.tsx"></demo>

## Layout and arrangement

### Affix direction, offset and container

Scroll each bordered area separately to compare top/bottom affixing and offsets within an explicit `target` scroll container.

<demo src="./__demos__/AffixBottomDemo.en-US.tsx"></demo>

## Interaction and control

### Change event

Scroll down and back to the top to observe fixed-state transitions via `onChange`. Omitting `target` finds the nearest scrolling ancestor or falls back to `window`; `offsetTop` and `offsetBottom` also accept CSS lengths.

<demo src="./__demos__/AffixChange.en-US.tsx"></demo>

### Disabled, CSS mode and manual update

After pinning, disable Affix via `disabled`, switch to native sticky positioning with `cssMode`, or call `updatePosition()` on the ref after layout changes.

<demo src="./__demos__/AffixControls.en-US.tsx"></demo>
