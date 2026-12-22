Present events in chronological or reverse order.

## Basic examples

### Basic usage

Basic timeline usage with optional `reverse` order.

<demo src="./__demos__/TimelineDemo.en-US.tsx"></demo>

## Appearance and states

### Type

Customize connector line styles and colors with `lineType` and `lineColor`.

<demo src="./__demos__/LineTypes.en-US.tsx"></demo>

## Layout and arrangement

### Timeline direction and labels

Compare orientation, sequence, and label placement independently of pending states and custom nodes.

<details>
<summary>Configuration notes and constraints</summary>

#### Vertical timeline

Displays events along a vertical axis by default.

#### Horizontal timeline

Set `orientation="horizontal"` to arrange events horizontally.

#### Label placement

Use `labelPosition` to place labels on the same side as the content or opposite it.

</details>

<demo src="./__demos__/Layout.en-US.tsx"></demo>

## Content and presentation

### Pending

Use `pending` or `pendingContent` to append an in-progress milestone, and customize its indicator with `dot`.

<demo src="./__demos__/Pending.en-US.tsx"></demo>

### Mode

Set `mode="alternate"` to alternate items across the axis. Use `contentPlacement` on `Timeline.Item` to specify the physical side for an individual entry.

<demo src="./__demos__/Modes.en-US.tsx"></demo>

## Customization and slots

### Icon

Combine custom node icons with structured item content.

<demo src="./__demos__/Icons.en-US.tsx"></demo>

### Dot

Set node color and style with `dotColor` and `dotType`, or pass a custom React node to `dot`.

<demo src="./__demos__/Dots.en-US.tsx"></demo>

### Custom

Pass a custom React node to the `label` prop on `Timeline.Item` to customize label rendering.

<demo src="./__demos__/Labels.en-US.tsx"></demo>
