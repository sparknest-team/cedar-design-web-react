Trigger actions or navigation. The five variants are `default` (filled), `standard` (tinted with a subtle border), `text`, `outline`, and `tonal` (tinted without a border); when both `status` and `variant` are `default`, the button renders with a black background and white text. `Button` and `ButtonGroup` have no shadow by default; set `elevation` explicitly when needed.

Disabled styling follows the variant: solid semantic buttons use a muted status fill, `text` and `outline` stay transparent with muted status text, `tonal` keeps a soft background, and neutral buttons use neutral disabled tokens. When disabled, `color` and `textColor` overrides, hover/active feedback, and elevation shadows are suspended.

## Basic examples

### Eight statuses

<demo src="./__demos__/basic.en-US.tsx"></demo>

## Appearance and states

### Variants, statuses and sizes

<demo src="./__demos__/variants.en-US.tsx"></demo>

### Five sizes

<demo src="./__demos__/sizes.en-US.tsx"></demo>

### Disabled buttons and links

<demo src="./__demos__/disabled.en-US.tsx"></demo>

### Colors, ripple and elevation

<demo src="./__demos__/custom-color.en-US.tsx"></demo>

## Icons and layout

### Icons and label layouts

<demo src="./__demos__/icons.en-US.tsx"></demo>

### Block buttons

<demo src="./__demos__/block.en-US.tsx"></demo>

## Button groups

### Group inheritance and overrides

<demo src="./__demos__/group-inheritance.en-US.tsx"></demo>

### Button Group Layout

<demo src="./__demos__/group-layout.en-US.tsx"></demo>

### Button Group Content

<demo src="./__demos__/group-content.en-US.tsx"></demo>

## Forms and events

### Control Sizes

Change the size and appearance to compare field heights, clear actions, and single-line selected tags.

<demo src="../field-decorator/__demos__/ControlSizes.en-US.tsx"></demo>

### Native form, focus and touch events

Submit or reset the form, then try skipping a button with Tab, focusing, blurring, and touching the preview button.

<demo src="./__demos__/form.en-US.tsx"></demo>

## Loading and action feedback

### Loading layouts and animations

<demo src="./__demos__/loading-gallery.en-US.tsx"></demo>

### Loading Appearance

<demo src="./__demos__/loading-appearance.en-US.tsx"></demo>

### Feedback

<demo src="./__demos__/feedback.en-US.tsx"></demo>

### Controlled loading and failure recovery

<demo src="./__demos__/controlled-loading.en-US.tsx"></demo>
