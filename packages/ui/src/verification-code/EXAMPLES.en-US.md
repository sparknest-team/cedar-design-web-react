Enter a verification code across a sequence of inputs.

## Basic examples

### Basic usage

Controlled six-digit verification code input displaying the current value.

<demo src="./__demos__/VerificationCodeDemo.en-US.tsx"></demo>

## Appearance and states

### Appearance

- `variant`: Selects the visual variant.
- `size`: Controls the component size.
- `align`: Controls alignment along the inline axis.

<demo src="./__demos__/CodeAppearance.en-US.tsx"></demo>

### Appearance Lab

Keep content fixed while comparing variants, sizes, and statuses side by side across segmented verification inputs.

<demo src="./__demos__/CodeAppearanceLab.en-US.tsx"></demo>

### States

- `readOnly`: Displays the current value without allowing edits.
- `disabled`: Prevents user interaction.
- `status="danger"`: Applies error status styling.

<demo src="./__demos__/CodeStates.en-US.tsx"></demo>

## Data and options

### Formatting

`initial` means no public override; CSS reads size fallbacks at the component element and can be overridden through component `style` or theme tokens.

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Verification codes are LTR content: rendering, pasting, and focus movement use the original string order, while outer `align` `start` / `end` follows reading direction. RTL does not reverse code characters.

<demo src="./__demos__/CodeFormatting.en-US.tsx"></demo>

## Interaction and control

### State Lab

Toggle `disabled` and `readOnly` on the same six-digit code to compare interaction states.

Set `editMode` on the field, FormItem, or Form, in that order of precedence (defaulting to `direct`). Confirm to save a draft or cancel to keep the original value; use `beforeCommit` to guard saving in deferred editors.

<demo src="./__demos__/CodeStateLab.en-US.tsx"></demo>
