Truncate single-line or multi-line text with an ellipsis, optional click/keyboard expansion, and `Tooltip` previews.

## Basic examples

### Single line

<demo src="./__demos__/EllipsisSingle.en-US.tsx"></demo>

## Content and presentation

### Multiple lines

Set `lineClamp` to a finite line count of at least `1` (decimals are floored; invalid values fall back to single-line truncation). `Tooltip` is enabled by default and remains focusable via `Tab`; prefer plain text or non-interactive inline content.

<demo src="./__demos__/EllipsisMulti.en-US.tsx"></demo>

## Customization and slots

### Custom tooltip

Provide custom tooltip content with `tooltipContent`, or pass configuration options to `tooltip` (`false` disables the tooltip).

<demo src="./__demos__/EllipsisTooltip.en-US.tsx"></demo>

## Interaction and control

### Interactive expansion

Set `expandTrigger="click"` to allow toggling expansion via click, `Enter`, or `Space`.

<demo src="./__demos__/EllipsisDemo.en-US.tsx"></demo>

### Controlled expansion

Control the expanded state explicitly with `expand` and `onExpandChange`.

<demo src="./__demos__/EllipsisControlled.en-US.tsx"></demo>
