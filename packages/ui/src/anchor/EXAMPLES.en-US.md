Link to sections of a page and highlight the section currently in view.

## Basic examples

### Basic usage

Set `showBackground={false}` to hide the active link background and use `sublist` for nested anchor links.

<demo src="./__demos__/AnchorDemo.en-US.tsx"></demo>

## Layout and arrangement

### Affix

Wrap `CAnchor` in `CAffix` with `offsetTop={80}` to keep the table of contents pinned while scrolling.

<demo src="./__demos__/AnchorAffix.en-US.tsx"></demo>

## Content and presentation

### Show Line

Set `showLine={false}` to hide the start axis while keeping the active background independent. The axis and highlight sit at inline start and link indentation uses logical positioning.

<demo src="./__demos__/AnchorIndicators.en-US.tsx"></demo>

### Hash

Set `changeHash={false}` so clicking an anchor scrolls to the target without updating the URL hash.

<demo src="./__demos__/AnchorHash.en-US.tsx"></demo>

## Lifecycle and edge cases

### Boundary

Configure `boundary` to customize target alignment or pixel offset from the scroll container.

<demo src="./__demos__/AnchorBoundary.en-US.tsx"></demo>

### Scroll Lifecycle

Repeated clicks, `Activity` deactivation, unmounting, or changing `scrollContainer` or `boundary` cancels the previous scroll animation without resuming stale work on reactivation.

<demo src="./__demos__/AnchorLifecycle.en-US.tsx"></demo>
