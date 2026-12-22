Click a trigger element to display structured content. Popover can contain buttons, forms, and other interactive elements; use Tooltip for plain-text hints.

## Basic examples

### Basic usage

Click the button to open the device status. Set theme variables on the container that receives the popup.

<demo src="./__demos__/PopoverBasics.en-US.tsx"></demo>

## Interaction and control

### Interactive

Popover defaults to `unmountOnClose={false}`, retaining form drafts after closing.

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Content defaults to inline-start alignment and popovers inherit source direction. Logical `start` / `end` follow reading direction; explicit `left` / `right` placements remain physical.

With `hideEmpty`, the panel is hidden when the title is empty and the body contains only whitespace. The `open` state is unchanged and the panel appears when content becomes available. Component nodes count as content.

<demo src="./__demos__/QuickNote.en-US.tsx"></demo>
