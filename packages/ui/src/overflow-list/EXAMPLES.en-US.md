Display the items that fit and collect the remaining items in an overflow group.

## Basic examples

### Basic usage

Resize the container or customize `renderOverflow` to observe hidden item counts via `onChange`.

<demo src="./__demos__/OverflowListDemo.en-US.tsx"></demo>

## Layout and arrangement

### Collapse direction

Set `from` to collapse from the logical start or end, and compare visible items in `dir="rtl"`. Setting `min` to the total item count retains all items.

<demo src="./__demos__/OverflowListDirection.en-US.tsx"></demo>
