Label an item with a short piece of text for selection, filtering, and categorization.

## Basic examples

### Basic usage

Basic tag labels and common preset colors.

<demo src="./__demos__/TagBasicLabels.en-US.tsx"></demo>

## Appearance and states

### Color

Use `color` to pick a built-in palette preset or a custom CSS color, pairing with `textColor` when needed to maintain contrast.

<demo src="./__demos__/TagCustomColors.en-US.tsx"></demo>

### Appearance configuration comparison

Choose an axis to compare all its available values side by side while keeping other settings (`variant`, `status`, `size`, `shape`) and content identical. Explicit `color` takes precedence over `status`.

<demo src="./__demos__/TagAppearance.en-US.tsx"></demo>

## Content and presentation

### Checkable

Set `checkable` to enable click and keyboard (Space / Enter) selection. Manage selection as controlled state via `value` and `onValueChange`, or initialize uncontrolled state with `defaultValue`. Loading tags block selection toggles.

<demo src="./__demos__/TagControlledCheck.en-US.tsx"></demo>

### Icon

Pass a `ReactNode` to `icon` to display a leading icon inside the tag.

<demo src="./__demos__/TagIcons.en-US.tsx"></demo>

## Interaction and control

### Closable

Enable dismissal with `closable` to trigger `onClose` and `onShowChange`, or control visibility directly via `show` while preserving the fade-out transition.

<demo src="./__demos__/TagDemo.en-US.tsx"></demo>

### Dynamic Tag

Combine a controlled list with an inline input to dynamically add and remove tags.

<demo src="./__demos__/TagDynamicList.en-US.tsx"></demo>

### Loading

Set `loading` to display a busy indicator on the tag.

<demo src="./__demos__/TagBusyControl.en-US.tsx"></demo>
