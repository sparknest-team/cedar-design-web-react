## API

Import `Slider`, `SliderProps`, and `SliderInstance` from `@cedar-design/ui-react/slider`. The stylesheet is `@cedar-design/ui-react/slider/style`.

When `disabled`, `readOnly`, `status`, or `readPretty` is omitted, the slider inherits that state from the form. Pass `false` for boolean flags or `"default"` for `status` to override it.

### Slider Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled number or range model. Use a `[lower, upper]` tuple for a range. | `SliderModelValue` (`number \| [number, number] \| [] \| null`) | - |
| `defaultValue` | Initial uncontrolled number or range value. | `SliderValue` (`number \| [number, number]`) | `0` |
| `min` | Lower bound of the slider. | `number \| string` | `0` |
| `max` | Upper bound of the slider. | `number \| string` | `100` |
| `step` | Stepping interval (positive number). | `number \| string` | `1` |
| `range` | Enables dual-thumb range selection. Range thumbs cannot cross. | `boolean` | `false` |
| `orientation` | Track orientation, either horizontal or vertical. | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `showTicks` | Whether to render step ticks along the track (omitted automatically when the step count reaches 1000 or more). | `boolean` | `false` |
| `marks` | Custom mark labels keyed by numeric positions within `[min, max]`. | `Record<number, string>` | - |
| `showInput` | Whether to display numeric input fields that commit values directly. | `boolean` | `false` |
| `disabled` | Disables slider interaction. A disabled native `fieldset` removes the thumbs from the tab order and ends an active drag at its last proposed value; controls in the first `legend` follow the native exception. | `boolean` | - |
| `readOnly` | Keeps the slider focusable while preventing value changes. | `boolean` | - |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `showTooltip` | Controls tooltip visibility: `true` shows on hover, focus, or drag, `'always'` keeps tooltips visible, and `false` hides them. | `boolean \| 'always'` | `true` |
| `formatTooltip` | Formats tooltip text and thumb `aria-valuetext`. | `(value: number) => string \| number` | - |
| `activeColor` | Fill color of the active range bar. | `string` | - |
| `trackColor` | Background color of the unselected rail. | `string` | - |
| `thumbColor` | Color of the slider thumb. | `string` | - |
| `labelColor` | Background color of the tooltip. | `string` | - |
| `labelTextColor` | Text color of the tooltip. | `string` | - |
| `trackHeight` | Track thickness (positive pixel number or CSS length). | `number \| string` | - |
| `thumbSize` | Thumb diameter (positive pixel number or CSS length). | `number \| string` | - |
| `ariaLabel` | Accessible thumb name. In range mode, pass a two-string tuple to name the two thumbs individually. | `string \| [string, string]` | - |
| `aria-label` | Native accessible label fallback when `ariaLabel` is not supplied. | `string` | - |
| `aria-describedby` | Space-separated IDs describing the slider, merged with form field descriptions and validation messages. | `string` | - |

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `editMode` | Editing mode. `'direct'` edits inline; `'click'` or `'dblclick'` opens a popup draft editor that publishes its value on confirm. Consecutive interactions in an open editor each use the latest draft. Canceling ends the active drag and discards queued pointer movements, steps, and numeric edits. | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled visibility of the deferred popup editor. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled visibility of the deferred popup editor. | `boolean` | `false` |
| `openTriggerTarget` | Trigger target that opens the deferred editor (`'field'` or `'icon'`). | `'field' \| 'icon'` | `'field'` |
| `placeholder` | Placeholder text shown on the deferred editor trigger. | `string` | - |
| `popupContainer` | Mount target for the deferred editor popup, or `false` to mount inline. | `string \| HTMLElement \| false` | - |
| `beforeCommit` | Guard executed before confirming a deferred edit. Return a boolean or Promise, or call `done`. Use `context.signal` to handle cancellation. | `(payload: { value: SliderModelValue; previousValue: SliderModelValue }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | - |
| `readPretty` | Renders a read-only formatted presentation instead of interactive controls. | `boolean` | - |
| `emptyText` | Fallback text displayed when the value is considered empty in read view or deferred trigger view. | `string` | `'-'` |
| `emptyValues` | Values treated as empty (an empty array `[]` is also always treated as empty). | `readonly unknown[]` | `[null, undefined, '']` |
| `clearable` | Enables the clear action inside the deferred popup editor. | `boolean` | `false` |
| `emptyValue` | Value or factory used when clearing in the deferred popup editor. | `SliderModelValue \| (() => SliderModelValue)` | - |

### Slider Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderButton` | `(scope: { currentValue: number; index: number }) => ReactNode` | Customizes thumb content, receiving `currentValue` and thumb `index`. |
| `renderRead` | `(value: SliderModelValue, text: string) => ReactNode` | Customizes the `readPretty` presentation, receiving the current model value and formatted summary text. |

### Slider Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: SliderModelValue) => void` | Fired when the committed model value changes. |
| `onChange` | `(value: SliderModelValue) => void` | Fired after `onValueChange` with the new model value. |
| `onStart` | `() => void` | Reports the beginning of a drag, track click, keyboard step, or numeric input commit. |
| `onEnd` | `(value: SliderValue) => void` | Fired when an interaction finishes, receiving the last value proposed by that interaction (including when a drag ends because a parent `fieldset` becomes disabled). |
| `onOpenChange` | `(open: boolean) => void` | Fired when deferred popup visibility changes. |

### Slider Methods

Access `SliderInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the thumb at the zero-based `index` (defaults to `0`; requests opening the popup first in deferred editing mode). |
| `blur` | `() => void` | Blurs the focused thumb or deferred editor. |

## Types

```ts
import {
  Slider,
  type SliderEmits,
  type SliderExpose,
  type SliderInstance,
  type SliderModelValue,
  type SliderOrientation,
  type SliderProps,
  type SliderSlots,
  type SliderTooltipFormatter,
  type SliderTooltipVisibility,
  type SliderValue,
} from '@cedar-design/ui-react'
```

```ts
export type SliderOrientation = NonNullable<SliderTrackProps["orientation"]>
export type SliderTooltipFormatter = NonNullable<SliderTrackProps["formatTooltip"]>
export type SliderTooltipVisibility = NonNullable<SliderTrackProps["showTooltip"]>
export type SliderModelValue = SliderValue | [] | null
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                              | Default / condition                    | Affected styles                                                         |
| ------------------------------------- | -------------------------------------- | ----------------------------------------------------------------------- |
| `--c-slider-active-color`             | `var(--c-sys-color-accent)`            | `background`                                                            |
| `--c-slider-control-height`           | `var(--c-sys-control-height-md)`       | `height`, `min-height`, `padding-bottom`, `padding-inline-end`, `width` |
| `--c-slider-disabled-color`           | `var(--c-sys-color-content-disabled)`  | `background`, `border-color`                                            |
| `--c-slider-error-color`              | `var(--c-sys-color-content-danger)`    | Component styling                                                       |
| `--c-slider-font-size`                | `var(--c-sys-font-size-sm)`            | `font-size`                                                             |
| `--c-slider-gap`                      | `var(--c-sys-space-4)`                 | `bottom`, `gap`, `left`, `padding`                                      |
| `--c-slider-input-width`              | `80px`                                 | `width`                                                                 |
| `--c-slider-border-radius`            | `var(--c-sys-radius-md)`               | `border-radius`                                                         |
| `--c-slider-status-danger-color`      | `var(--c-sys-color-status-danger)`     | `background`, `border-color`                                            |
| `--c-slider-status-default-color`     | `var(--c-sys-color-content-primary)`   | `background`, `border-color`                                            |
| `--c-slider-status-info-color`        | `var(--c-sys-color-status-info)`       | `background`, `border-color`                                            |
| `--c-slider-status-primary-color`     | `var(--c-sys-color-action-primary)`    | `background`, `border-color`                                            |
| `--c-slider-status-secondary-color`   | `var(--c-sys-color-content-secondary)` | `background`, `border-color`                                            |
| `--c-slider-status-success-color`     | `var(--c-sys-color-status-success)`    | `background`, `border-color`                                            |
| `--c-slider-status-tertiary-color`    | `var(--c-sys-color-content-tertiary)`  | `background`, `border-color`                                            |
| `--c-slider-status-warning-color`     | `var(--c-sys-color-status-warning)`    | `background`, `border-color`                                            |
| `--c-slider-text-color`               | `var(--c-sys-color-content-secondary)` | `color`                                                                 |
| `--c-slider-thumb-border-color`       | `var(--c-sys-color-accent)`            | `border`                                                                |
| `--c-slider-thumb-border-width`       | `2px`                                  | `border`                                                                |
| `--c-slider-thumb-color`              | `var(--c-sys-color-surface-default)`   | `background`                                                            |
| `--c-slider-thumb-size`               | `16px`                                 | `height`, `width`                                                       |
| `--c-slider-tooltip-background-color` | `var(--c-sys-color-surface-tooltip)`   | `background`                                                            |
| `--c-slider-tooltip-color`            | `var(--c-sys-color-content-on-dark)`   | `color`                                                                 |
| `--c-slider-track-color`              | `var(--c-sys-color-state-hover)`       | `background`                                                            |
| `--c-slider-track-height`             | `4px`                                  | `height`, `width`                                                       |
| `--c-slider-transition-duration`      | `var(--c-sys-motion-duration-fast)`    | `transition`                                                            |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-slider-active-color: var(--c-sys-color-accent);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
