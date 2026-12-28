## API

Import `Rate`, `RateProps`, and `RateInstance` from `@cedar-design/ui-react/rate`. The stylesheet is `@cedar-design/ui-react/rate/style`.

### Rate Props

Consecutive interactions use the latest local score in uncontrolled mode and the score accepted by the owner in controlled mode. When focused, arrow keys, `Home`, and `End` adjust the score by step (Left/Right follow reading direction). In deferred editing mode, confirming a popup draft publishes its value, while canceling the editor discards queued click and keyboard events.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled score value | `number \| null` | `undefined` |
| `defaultValue` | Initial uncontrolled score value | `number` | `0` |
| `count` | Icon count (floored within `(0, 1000]`, falling back to `5` when out of range; fixed at `5` when `grading` is enabled) | `number \| string` | `5` |
| `allowHalf` | Enables half-point steps (`0.5`) | `boolean` | `false` |
| `grading` | Enables five-level grading face mode | `boolean` | `false` |
| `clearable` | Enables repeat-click clearing in direct mode and exposes the clear action in the deferred popup editor | `boolean` | `false` |
| `emptyValue` | Cleared value (`0` when omitted in direct repeat-click clearing; falls back to `defaultValue` when omitted in popup clear) | `(number \| null) \| (() => number \| null)` | `undefined` |
| `disabled` | Disables rating interaction | `boolean` | `undefined` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | Makes the rating control read-only | `boolean` | `undefined` |
| `icon` | Full active icon (registered icon name, built-in symbol key, or component) | `string \| ComponentType` | `-` |
| `emptyIcon` | Empty state icon (registered icon name, built-in symbol key, or component) | `string \| ComponentType` | `-` |
| `halfIcon` | Half-filled icon (falls back to `icon` or built-in half star when omitted) | `string \| ComponentType` | `-` |
| `color` | Active icon color, accepting a CSS color string or threshold-based color map | `string \| Record<string, string>` | `-` |
| `disabledColor` | Icon color when disabled | `string` | `-` |
| `emptyColor` | Icon color for empty items | `string` | `-` |
| `size` | Icon size | `number \| string` | `-` |
| `gap` | Spacing between icons | `number \| string` | `-` |
| `ripple` | Enables ripple feedback on interaction | `boolean` | `true` |
| `ariaLabel` | Accessible name for the rating slider (`role="slider"`). Native `aria-label` is also forwarded | `string` | `-` |
| `editMode` | Configures direct or popup draft editing | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled visibility of the deferred popup editor | `boolean` | `undefined` |
| `defaultOpen` | Initial uncontrolled visibility of the deferred popup editor | `boolean` | `false` |
| `popupContainer` | Mount target for the deferred popup editor (`false` renders inline) | `string \| HTMLElement \| false` | `undefined` |
| `beforeCommit` | Guard run before confirming a deferred edit; return a boolean or Promise, or call `done`, and use `context.signal` for cancellation | `CommitGuard<number \| null>` | `-` |
| `readPretty` | Renders the read-only presentation | `boolean` | `undefined` |
| `emptyText` | Fallback text displayed in read presentation when the value is empty | `string` | `'-'` |
| `emptyValues` | Empty-value policy for read presentation and form fields | `readonly unknown[]` | `[null, undefined, '']` |

### Rate Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `character` | `(state: { index: number; value: number; active: boolean }) => ReactNode` | Renders custom character content from the score state when `grading` is `false` |
| `renderRead` | `(value: number \| null, text: string) => ReactNode` | Customizes the `readPretty` presentation |

### Rate Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: number \| null) => void` | Emitted when the score updates, preceding `onChange` |
| `onChange` | `(value: number \| null) => void` | Emitted after `onValueChange` when the score changes |
| `onHoverChange` | `(value: number \| null) => void` | Reports the pointer preview score (`0` when leaving or locked) |
| `onOpenChange` | `(open: boolean) => void` | Emitted when the deferred popup editor opens or closes |

### Rate Methods

`ref` (`RateInstance`) exposes the following methods:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the rating control (or focuses/opens the deferred editor) |
| `blur` | `() => void` | Blurs the rating control or deferred editor |

## Types

```ts
import {
  Rate,
  type RateCharacterSlotProps,
  type RateColor,
  type RateEmits,
  type RateExpose,
  type RateIcon,
  type RateInstance,
  type RateProps,
  type RateReadSlotProps,
  type RateSlots,
} from '@cedar-design/ui-react'
```

```ts
export type RateColor = string | Record<string, string>
export type RateIcon = string | ComponentType
export type RateInstance = RateExpose
```

## CSS Variables

Cedar defaults to gold stars and compact spacing. Maple defaults to the theme primary color and larger touch spacing. CSS variables with the same suffix serve the same purpose on both platforms, while defaults may differ.

`transition-duration` controls hover/color transitions, `scale-duration` controls selection animation, and `transition-timing-function` controls easing. Reduced motion disables these animations. `size` and `gap` props override the corresponding tokens for a single instance.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                              | Default / condition                            | Affected styles           |
| ------------------------------------- | ---------------------------------------------- | ------------------------- |
| `--c-rate-action-padding`             | `0px`                                          | `padding`                 |
| `--c-rate-color-active`               | `var(--c-gold-6)`                              | `color`                   |
| `--c-rate-active-scale`               | `1.2`                                          | `transform`               |
| `--c-rate-color-disabled`             | `var(--c-sys-color-content-disabled)`          | `color`                   |
| `--c-rate-empty-color`                | `var(--c-sys-color-fill-default)`                        | `color`                   |
| `--c-rate-error-color`                | `var(--c-sys-color-content-danger)`            | `color`                   |
| `--c-rate-color-focus`                | `var(--c-sys-color-action-primary)`            | Component styling         |
| `--c-rate-focus-offset`               | `2px`                                          | Component styling         |
| `--c-rate-focus-width`                | `2px`                                          | Component styling         |
| `--c-rate-gap`                        | `var(--c-sys-space-4)`                         | `margin-inline-end`       |
| `--c-rate-min-height`                 | `var(--c-size-md)`                             | `min-height`              |
| `--c-rate-scale-duration`             | `var(--c-transition-duration-4)`               | `animation`               |
| `--c-rate-size`                       | `var(--c-font-size-title-3)`                   | `font-size`               |
| `--c-rate-status-danger-color`        | `var(--c-sys-color-status-danger)`             | `color`                   |
| `--c-rate-status-default-color`       | `var(--c-sys-color-content-primary)`           | `color`                   |
| `--c-rate-status-info-color`          | `var(--c-sys-color-status-info)`               | `color`                   |
| `--c-rate-status-primary-color`       | `var(--c-sys-color-action-primary)`            | `color`                   |
| `--c-rate-status-secondary-color`     | `var(--c-sys-color-content-secondary)`         | `color`                   |
| `--c-rate-status-success-color`       | `var(--c-sys-color-status-success)`            | `color`                   |
| `--c-rate-status-tertiary-color`      | `var(--c-sys-color-content-tertiary)`          | `color`                   |
| `--c-rate-status-warning-color`       | `var(--c-sys-color-status-warning)`            | `color`                   |
| `--c-rate-transition-duration`        | `var(--c-sys-motion-duration-standard)`        | `transition`              |
| `--c-rate-transition-timing-function` | `var(--c-transition-timing-function-standard)` | `animation`, `transition` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-rate-action-padding: 0px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
