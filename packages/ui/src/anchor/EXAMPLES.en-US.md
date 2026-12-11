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

Toggle the guide line and active background independently.

<demo src="./__demos__/AnchorIndicators.en-US.tsx"></demo>

### Hash

The embedded page shows the change to its own native fragment.

<demo src="./__demos__/AnchorHash.en-US.tsx"></demo>

## Lifecycle and edge cases

### Boundary

Compare the distance between the target and the scrollport top.

<demo src="./__demos__/AnchorBoundary.en-US.tsx"></demo>

### Scroll Lifecycle

Changing the scroll container cancels its previous animation.

<demo src="./__demos__/AnchorLifecycle.en-US.tsx"></demo>

## Additional examples

### Encoded fragments

Jump to a heading whose ID includes a non-ASCII character. The fragment link stays within its own scroll container.

<demo src="./__demos__/EncodedAnchor.en-US.tsx"></demo>
