A surface container for grouping media previews, structured summaries, and contextual actions, supporting multiple visual variants, cover layout directions, and top-layer floating expansion.

Prop or data updates synchronously invalidate stale render generations; closing, switching to a horizontal direction, or unmounting cancels pending frame and timer continuations so floating lifecycle phases remain consistent.

## Basic examples

### Basic usage and subtitle

Compose a title, subtitle, and body content in a single card.

<demo src="./__demos__/CardBasics.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Select an axis to compare all of its values side by side while keeping other settings and content identical across `default`, `outline`, and `tonal` surfaces.

<demo src="./__demos__/CardAppearanceLab.en-US.tsx"></demo>

### Card sizes and heading levels

Control spacing density with `size` and semantic heading hierarchy (`h1`–`h6`) with `headingLevel`; omitting the description or body removes its container and spacing.

<demo src="./__demos__/CardSizeAndHeadings.en-US.tsx"></demo>

### Hover style

Enable `hoverable` and move the pointer over the card to inspect hover elevation feedback.

<demo src="./__demos__/CardHoverable.en-US.tsx"></demo>

## Layout and arrangement

### Images and directions

Switch `direction` (`column`, `row`, `row-reverse`) to change cover and body alignment, and compare `imageSrc` with custom `cover` content.

<demo src="./__demos__/CardCoverLayout.en-US.tsx"></demo>

### Composing Tabs and nested cards

Use an outer card to frame a report while switching nested cards and sections with `Tabs` and preserving semantic heading levels.

<demo src="./__demos__/CardNestedTabs.en-US.tsx"></demo>

## Content and presentation

### Long title and tooltip

Combine custom title rendering with truncation styles and a tooltip so hovering or focusing reveals the full text.

<demo src="./__demos__/CardLongTitle.en-US.tsx"></demo>

## Customization and slots

### Custom header

Supply the entire header region through the `header` prop.

<demo src="./__demos__/CardCustomHeader.en-US.tsx"></demo>

### Content slots

Compose a title action, description, top or bottom dividers, and footer actions independently.

<demo src="./__demos__/CardContentSlots.en-US.tsx"></demo>

## Interaction and control

### Ripple and click

Enable `ripple` with `onClick` to track activations from both pointer and keyboard input.

<demo src="./__demos__/CardRippleClick.en-US.tsx"></demo>

### Floating and close

Control top-layer expansion on vertical cards with `floating` and `onFloatingChange`, then dismiss via the built-in close button or `Escape`.

<demo src="./__demos__/CardDemo.en-US.tsx"></demo>

## Lifecycle and edge cases

### Floating scheduler lifecycle

Toggle ripple, `floatingDuration`, visibility, and mounting to verify draft preservation and background restoration.

<demo src="./__demos__/CardFloatingLifecycle.en-US.tsx"></demo>
