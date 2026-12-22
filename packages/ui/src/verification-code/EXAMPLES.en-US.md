Enter a verification code across a sequence of inputs, supporting whole-code distribution, per-character formatting, and form state inheritance.

## Basic examples

### Basic usage

Enter a four-digit pickup code to observe `onFinish` completion after acceptance.

<demo src="./__demos__/VerificationCodeDemo.en-US.tsx"></demo>

## Appearance and states

### Appearance

Compare visual variants and toggle character masking on the same value.

<demo src="./__demos__/CodeAppearance.en-US.tsx"></demo>

### Appearance Lab

Keep content fixed while comparing variants and sizes side by side across segmented verification inputs.

<demo src="./__demos__/CodeAppearanceLab.en-US.tsx"></demo>

### States

Readonly cells can receive focus without allowing edits, disabled cells prevent interaction, and the error description associates with the group.

<demo src="./__demos__/CodeStates.en-US.tsx"></demo>

## Data and options

### Formatting

Paste text with separators to observe filtering and formatting via `pasteTransform`, `type`, and `formatter`. Verification codes inherit the nearest `dir="ltr|rtl"` for outer `align` (`start` / `end`) while rendering, pasting, and moving focus in original LTR character order.

<demo src="./__demos__/CodeFormatting.en-US.tsx"></demo>

## Interaction and control

### State Lab

`editMode` resolves from the field, FormItem, or Form, defaulting to `direct`. In deferred popup editing, confirming commits the draft while canceling preserves the original value; use `beforeCommit` to guard saving and keep the editor open when validation fails.

<demo src="./__demos__/CodeStateLab.en-US.tsx"></demo>
