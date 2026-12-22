Keyboard and pointer rating selection.

## Basic examples

### Basic usage

Basic rating component usage.

<demo src="./__demos__/RateDemo.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/Appearance.en-US.tsx"></demo>

### Readonly

Set `readOnly` to display the current score without allowing edits.

<demo src="./__demos__/RateAppearanceStates.en-US.tsx"></demo>

### Color

Customize the active color with `color`, or pass a threshold map to vary colors by score.

<demo src="./__demos__/RateThresholdColors.en-US.tsx"></demo>

## Content and presentation

### Sizes And Symbols

Configure icon dimensions and spacing with `size` and `gap`, or combine `grading` and `character` for custom symbols.

<demo src="./__demos__/RateSizesAndGrading.en-US.tsx"></demo>

### Half

Set `allowHalf` to enable half-point steps.

<demo src="./__demos__/RateHalfPoint.en-US.tsx"></demo>

### Rating count and clearing

Compare rating totals and clearing the current selection, separately from half steps, keyboards, and controlled values. Set `clearable` to clear when clicking the current score again, and use `count` to configure the item total (`0 < count <= 1000`, floored to at least 1, falling back to 5 when invalid).

<demo src="./__demos__/RateCountAndClear.en-US.tsx"></demo>

### Grading

Set `grading` to use fixed five-face rating icons.

<demo src="./__demos__/RateAppearanceDemo.en-US.tsx"></demo>

## Customization and slots

### Character

Use the `character` render prop to replace stars with custom characters, icons, numbers, or text.

<demo src="./__demos__/RateCharacters.en-US.tsx"></demo>

## Interaction and control

### State Lab

Toggle `disabled` and `readOnly` on the same controlled value to inspect interaction changes while keeping controls available to restore editing.

<demo src="./__demos__/RateStateLab.en-US.tsx"></demo>

### Keyboard

Focus with Tab, adjust with arrow keys, press Home to clear to zero, and press End for the maximum score. Read-only controls remain focusable while disabled controls leave the Tab sequence.

<demo src="./__demos__/RateDirectionAndFocus.en-US.tsx"></demo>
