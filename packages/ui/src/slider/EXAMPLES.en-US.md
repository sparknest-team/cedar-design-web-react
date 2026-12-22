Select a single value or a numeric range within finite bounds, supporting controlled state via `value` and `onValueChange`.

In a native `dir="auto"` or `<bdi>` scope, changes to text direction automatically update thumb positioning and Left/Right arrow-key behavior. Horizontal sliders also follow the reading direction of their host ShadowRoot or ancestor container.

## Basic examples

### Basic usage

<demo src="./__demos__/SliderDemo.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/Appearance.en-US.tsx"></demo>

## Layout and arrangement

### Vertical

Set `orientation="vertical"` inside a container with a defined height (300px here). Moving upward increases the value and moving downward decreases it; range thumbs remain non-crossing.

<demo src="./__demos__/SliderVerticalDemo.en-US.tsx"></demo>

## Content and presentation

### Touch And Labels

Configure tooltip visibility with `showTooltip`, customize track and thumb dimensions/colors, or render custom thumb content via `renderButton`.

<demo src="./__demos__/SharedHandles.en-US.tsx"></demo>

## Interaction and control

### State Lab

Toggle `disabled`, `readOnly`, and `status="danger"` on the same slider to compare interactive behavior while keeping recovery controls outside the field.

Field editing precedence follows the field, `FormItem`, and `Form` `editMode` (defaulting to `direct`). In deferred popup editing, confirming commits the draft and canceling preserves the previous value; use `beforeCommit` to validate before saving, and `emptyValue={null}` when clearing should publish `null` explicitly.

Steps align to a decimal grid anchored at `min`, preserving exact bounds and non-crossing range constraints; `formatTooltip` formats display text without altering the numeric model.

<demo src="./__demos__/InteractionStates.en-US.tsx"></demo>

### Keyboard Input

Combine `step`, `marks`, `showTicks`, and `showInput` for stepped keyboard navigation, labeled marks, and paired numeric inputs.

<demo src="./__demos__/KeyboardInputs.en-US.tsx"></demo>

### Controlled Range

In controlled mode, thumb positions update only when the parent accepts proposals via `value` and `onValueChange`; `range` mode keeps both endpoints ordered without crossing.

<demo src="./__demos__/ControlledRange.en-US.tsx"></demo>

### Canceled pointer interactions

Every accepted pointer `onStart` pairs with a single `onEnd`, including gestures interrupted by `disabled`, `readOnly`, bound/step/orientation changes, pointer-capture loss, window blur, or unmount. `onEnd` receives the final proposal from that gesture (or the initial value if no change was proposed) without rolling back earlier `onValueChange` calls or manufacturing extra updates.

<demo src="./__demos__/InteractionSession.en-US.tsx"></demo>
