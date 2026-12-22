An unstyled anchored overlay primitive that coordinates triggering, positioning, portal mounting, layer stacking, and open state. Prefer Tooltip for hints, Popover for structured content, and Menu for command selection; use Trigger directly only when building new overlay components.

Replacing or clearing the reference element or unmounting removes scroll listeners from previous windows, and pending positioning or scroll-to-close tasks never leak into subsequent openings. `mouseEnterDelay` and `mouseLeaveDelay` delay interaction requests independently of CSS transition durations; canceled, replaced, or unmounted callbacks do not commit. Clicking two independent triggers closes the previous top-level popup before opening the next while treating nested popups as part of their parent layer. Controlled `open` reports requests via `onOpenChange`, leaving acceptance up to the caller.

## Basic examples

### Basic usage

Set theme variables on the container where the popup is mounted. Switch between click and context menu triggers to compare element and pointer anchoring.

<demo src="./__demos__/TriggerDemo.en-US.tsx"></demo>

## Layout and arrangement

### Placement

`placement` sets the preferred side; when `autoFitPosition` defaults to `true`, the final side may flip to fit the viewport. `top-start` describes anchor placement and edge alignment rather than a container corner. `start` and `end` on `top` / `bottom` mirror with reading direction, while `left` / `right` remain physical sides and vertical `start` / `end` keep top/bottom semantics.

<demo src="./__demos__/TriggerPlacement.en-US.tsx"></demo>

## Interaction and control

### Controlled

`popupOffset` sets the outward distance along the `placement` main axis, while `popupTranslate` applies an extra screen-axis offset. Control visibility via `open` and `onOpenChange` to accept or reject close requests, or close imperatively through the component ref. Built-in CSS transitions respect `prefers-reduced-motion: reduce` without changing visibility or callback semantics.

<demo src="./__demos__/TriggerControlled.en-US.tsx"></demo>
