Provide supplementary descriptions for buttons, icons, or truncated text. Responds to both pointer hover and keyboard focus by default; use Popover when interactive content is needed.

## Basic examples

### Basic usage

<demo src="./__demos__/TooltipBasics.en-US.tsx"></demo>

## Appearance and states

### Status

`status` selects the semantic state; `color` and `textColor` override the background and text colors.

<demo src="./__demos__/TooltipStatus.en-US.tsx"></demo>

Use `color` to customize the background and `size="xs"` for the smallest size. There is no `backgroundColor` or boolean `xs` prop.

When the popup is rendered through a Portal, CSS variables must be placed in the actual popup scope (for example via `popupStyle`); variables on the trigger button do not automatically inherit into external popups.

<demo src="./__demos__/TooltipCustomColors.en-US.tsx"></demo>

### Appearance configuration comparison

Choose an axis to compare its available values side by side with the same content while keeping other settings unchanged.

<details>
<summary>Configuration notes and constraints</summary>

#### Sizes

Tooltip implements two sizes: `md` and `xs`, defaulting to `md`.

#### Appearance combinations

Suitable for supplementary hover hints. Adjust status and size with identical content to compare the visual results directly.

</details>

<demo src="./__demos__/TooltipAppearance.en-US.tsx"></demo>

## Layout and arrangement

### Placement

<demo src="./__demos__/TooltipPlacement.en-US.tsx"></demo>

## Content and presentation

### Directive

Use `useTooltip` to bind a tooltip to an existing element. It opens on hover or focus, allows the pointer to enter the tooltip, and closes the topmost tooltip on Escape. Multiple `useTooltip` instances can coexist with regular `Tooltip` components. Passing `{ ellipsis: true }` applies single-line truncation and shows the full text hint only when plain text overflows horizontally or vertically.

<demo src="./__demos__/TooltipExistingReference.en-US.tsx"></demo>
<demo src="./__demos__/TooltipDemo.en-US.tsx"></demo>
