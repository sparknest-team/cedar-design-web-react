Link to sections of a page and highlight the section currently in view.

## Basic examples

### Basic usage

Select a link to jump within its scroll container.

<demo src="./__demos__/AnchorDemo.en-US.tsx"></demo>

## Layout and arrangement

### Affix

Scroll or select a link, then compare the pinned top offset.

<demo src="./__demos__/AnchorAffix.en-US.tsx"></demo>

## Content and presentation

### Show Line

Set `showLine={false}` to hide the guide line while controlling the active background independently via `showBackground`.

<demo src="./__demos__/AnchorIndicators.en-US.tsx"></demo>

### Hash

Set `changeHash={false}` to scroll to the target section without modifying the page URL fragment.

<demo src="./__demos__/AnchorHash.en-US.tsx"></demo>

## Lifecycle and edge cases

### Boundary

Configure `boundary` to customize target alignment or pixel offset from the scroll container.

<demo src="./__demos__/AnchorBoundary.en-US.tsx"></demo>

### Scroll Lifecycle

Repeated navigation, deactivation, or changing the scroll container or `boundary` cancels the previous scroll animation.

<demo src="./__demos__/AnchorLifecycle.en-US.tsx"></demo>
