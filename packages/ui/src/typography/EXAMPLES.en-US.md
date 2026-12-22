Format headings, paragraphs and inline text.

## Basic examples

### Basic usage

Format headings, paragraphs and inline text in a combined article layout.

<demo src="./__demos__/TypographyDemo.en-US.tsx"></demo>

## Content and presentation

### Title

Display headings across six levels.

<demo src="./__demos__/TypographyTitles.en-US.tsx"></demo>

### Text

Inline text across semantic statuses and decorations.

<demo src="./__demos__/TypographyTextStyles.en-US.tsx"></demo>

### Paragraph

Paragraph styles; default line height suits long prose, while `spacing="close"` suits short blocks.

<demo src="./__demos__/TypographyParagraphs.en-US.tsx"></demo>

### Ellipsis

Truncate multi-line content when space is limited, supporting JS measurement, CSS line clamp, Tooltip / Popover and expand / collapse.

<demo src="./__demos__/TypographyEllipsis.en-US.tsx"></demo>

## Interaction and control

### Operations

Provide built-in copy and inline edit interactions.

<demo src="./__demos__/TypographyOperations.en-US.tsx"></demo>

## Lifecycle and edge cases

### Scheduler Lifecycle

Repeated copies retain only the latest feedback timer, while hiding or unmounting cancels pending feedback and measurement work.

<demo src="./__demos__/TypographyLifecycle.en-US.tsx"></demo>
