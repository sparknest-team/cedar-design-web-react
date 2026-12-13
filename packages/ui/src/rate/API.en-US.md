## Rate API

Import `Rate`, `RateProps`, and `RateInstance` from `@cedar-design/ui-react/rate`. The stylesheet is `@cedar-design/ui-react/rate/style`.

### Props

Consecutive interactions use the latest local score in uncontrolled mode and the score accepted by the owner in controlled mode. When focused, arrow keys, `Home`, and `End` adjust the score by step (Left/Right follow reading direction). In deferred editing mode, confirming a popup draft publishes its value, while canceling the editor discards queued click and keyboard events.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| null` | `undefined` | Controlled score value |
| `defaultValue` | `number` | `0` | Initial uncontrolled score value |
| `count` | `number \| string` | `5` | Icon count (floored within `(0, 1000]`, falling back to `5` when out of range; fixed at `5` when `grading` is enabled) |
| `allowHalf` | `boolean` | `false` | Enables half-point steps (`0.5`) |
| `grading` | `boolean` | `false` | Enables five-level grading face mode |
| `clearable` | `boolean` | `false` | Enables repeat-click clearing in direct mode and exposes the clear action in the deferred popup editor |
| `emptyValue` | `(number \| null) \| (() => number \| null)` | `undefined` | Cleared value (`0` when omitted in direct repeat-click clearing; falls back to `defaultValue` when omitted in popup clear) |
| `disabled` | `boolean` | `undefined` | Disables rating interaction |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `readOnly` | `boolean` | `undefined` | Makes the rating control read-only |
| `icon` | `string \| ComponentType` | `-` | Full active icon (registered icon name, built-in symbol key, or component) |
| `emptyIcon` | `string \| ComponentType` | `-` | Empty state icon (registered icon name, built-in symbol key, or component) |
| `halfIcon` | `string \| ComponentType` | `-` | Half-filled icon (falls back to `icon` or built-in half star when omitted) |
| `color` | `string \| Record<string, string>` | `-` | Active icon color, accepting a CSS color string or threshold-based color map |
| `disabledColor` | `string` | `-` | Icon color when disabled |
| `emptyColor` | `string` | `-` | Icon color for empty items |
| `size` | `number \| string` | `-` | Icon size |
| `gap` | `number \| string` | `-` | Spacing between icons |
| `ripple` | `boolean` | `true` | Enables ripple feedback on interaction |
| `ariaLabel` | `string` | `-` | Accessible name for the rating slider (`role="slider"`). Native `aria-label` is also forwarded |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Configures direct or popup draft editing |
| `open` | `boolean` | `undefined` | Controlled visibility of the deferred popup editor |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled visibility of the deferred popup editor |
| `popupContainer` | `string \| HTMLElement \| false` | `undefined` | Mount target for the deferred popup editor (`false` renders inline) |
| `beforeCommit` | `CommitGuard<number \| null>` | `-` | Guard run before confirming a deferred edit; return a boolean or Promise, or call `done`, and use `context.signal` for cancellation |
| `readPretty` | `boolean` | `undefined` | Renders the read-only presentation |
| `emptyText` | `string` | `'-'` | Fallback text displayed in read presentation when the value is empty |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | Empty-value policy for read presentation and form fields |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `character` | `(state: { index: number; value: number; active: boolean }) => ReactNode` | Renders custom character content from the score state when `grading` is `false` |
| `renderRead` | `(value: number \| null, text: string) => ReactNode` | Customizes the `readPretty` presentation |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: number \| null) => void` | Emitted when the score updates, preceding `onChange` |
| `onChange` | `(value: number \| null) => void` | Emitted after `onValueChange` when the score changes |
| `onHoverChange` | `(value: number \| null) => void` | Reports the pointer preview score (`0` when leaving or locked) |
| `onOpenChange` | `(open: boolean) => void` | Emitted when the deferred popup editor opens or closes |

### Instance Methods

`ref` (`RateInstance`) exposes the following methods:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the rating control (or focuses/opens the deferred editor) |
| `blur` | `() => void` | Blurs the rating control or deferred editor |
