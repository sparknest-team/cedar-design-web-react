## Slider API

Import `Slider`, `SliderProps`, and `SliderInstance` from `@cedar-design/ui-react/slider`. The stylesheet is `@cedar-design/ui-react/slider/style`.

When `disabled`, `readOnly`, `error`, or `readPretty` is omitted, the slider inherits that state from the form. Pass `false` to override it.

### Value and Range

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `SliderModelValue` (`number \| [number, number] \| [] \| null`) | - | Controlled number or range model. Use a `[lower, upper]` tuple for a range. |
| `defaultValue` | `SliderValue` (`number \| [number, number]`) | `0` | Initial uncontrolled number or range value. |
| `min` | `number \| string` | `0` | Lower bound of the slider. |
| `max` | `number \| string` | `100` | Upper bound of the slider. |
| `step` | `number \| string` | `1` | Stepping interval (positive number). |
| `range` | `boolean` | `false` | Enables dual-thumb range selection. Range thumbs cannot cross. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Track orientation, either horizontal or vertical. |
| `showTicks` | `boolean` | `false` | Whether to render step ticks along the track (omitted automatically when the step count reaches 1000 or more). |
| `marks` | `Record<number, string>` | - | Custom mark labels keyed by numeric positions within `[min, max]`. |
| `showInput` | `boolean` | `false` | Whether to display numeric input fields that commit values directly. |
| `disabled` | `boolean` | - | Disables slider interaction. A disabled native `fieldset` removes the thumbs from the tab order and ends an active drag at its last proposed value; controls in the first `legend` follow the native exception. |
| `readOnly` | `boolean` | - | Keeps the slider focusable while preventing value changes. |
| `error` | `boolean` | - | Applies validation error styling and `aria-invalid` semantics. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |

### Tooltip, Appearance and Accessibility

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showTooltip` | `boolean \| 'always'` | `true` | Controls tooltip visibility: `true` shows on hover, focus, or drag, `'always'` keeps tooltips visible, and `false` hides them. |
| `formatTooltip` | `(value: number) => string \| number` | - | Formats tooltip text and thumb `aria-valuetext`. |
| `activeColor` | `string` | - | Fill color of the active range bar. |
| `trackColor` | `string` | - | Background color of the unselected rail. |
| `thumbColor` | `string` | - | Color of the slider thumb. |
| `labelColor` | `string` | - | Background color of the tooltip. |
| `labelTextColor` | `string` | - | Text color of the tooltip. |
| `trackHeight` | `number \| string` | - | Track thickness (positive pixel number or CSS length). |
| `thumbSize` | `number \| string` | - | Thumb diameter (positive pixel number or CSS length). |
| `ariaLabel` | `string \| [string, string]` | - | Accessible thumb name. In range mode, pass a two-string tuple to name the two thumbs individually. |
| `aria-label` | `string` | - | Native accessible label fallback when `ariaLabel` is not supplied. |
| `aria-describedby` | `string` | - | Space-separated IDs describing the slider, merged with form field descriptions and validation messages. |

### Deferred Editing and Read View

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Editing mode. `'direct'` edits inline; `'click'` or `'dblclick'` opens a popup draft editor that publishes its value on confirm. Consecutive interactions in an open editor each use the latest draft. Canceling ends the active drag and discards queued pointer movements, steps, and numeric edits. |
| `open` | `boolean` | - | Controlled visibility of the deferred popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled visibility of the deferred popup editor. |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | Trigger target that opens the deferred editor (`'field'` or `'icon'`). |
| `placeholder` | `string` | - | Placeholder text shown on the deferred editor trigger. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount target for the deferred editor popup, or `false` to mount inline. |
| `beforeCommit` | `(payload: { value: SliderModelValue; previousValue: SliderModelValue }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | - | Guard executed before confirming a deferred edit. Return a boolean or Promise, or call `done`. Use `context.signal` to handle cancellation. |
| `readPretty` | `boolean` | - | Renders a read-only formatted presentation instead of interactive controls. |
| `emptyText` | `string` | `'-'` | Fallback text displayed when the value is considered empty in read view or deferred trigger view. |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | Values treated as empty (an empty array `[]` is also always treated as empty). |
| `clearable` | `boolean` | `false` | Enables the clear action inside the deferred popup editor. |
| `emptyValue` | `SliderModelValue \| (() => SliderModelValue)` | - | Value or factory used when clearing in the deferred popup editor. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderButton` | `(scope: { currentValue: number; index: number }) => ReactNode` | Customizes thumb content, receiving `currentValue` and thumb `index`. |
| `renderRead` | `(value: SliderModelValue, text: string) => ReactNode` | Customizes the `readPretty` presentation, receiving the current model value and formatted summary text. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: SliderModelValue) => void` | Fired when the committed model value changes. |
| `onChange` | `(value: SliderModelValue) => void` | Fired after `onValueChange` with the new model value. |
| `onStart` | `() => void` | Reports the beginning of a drag, track click, keyboard step, or numeric input commit. |
| `onEnd` | `(value: SliderValue) => void` | Fired when an interaction finishes, receiving the last value proposed by that interaction (including when a drag ends because a parent `fieldset` becomes disabled). |
| `onOpenChange` | `(open: boolean) => void` | Fired when deferred popup visibility changes. |

### Instance Methods

Access `SliderInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the thumb at the zero-based `index` (defaults to `0`; requests opening the popup first in deferred editing mode). |
| `blur` | `() => void` | Blurs the focused thumb or deferred editor. |
