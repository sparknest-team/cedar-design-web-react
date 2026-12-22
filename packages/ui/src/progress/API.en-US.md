## API

Import `Progress`, `ProgressProps`, and `ProgressInstance` from `@cedar-design/ui-react/progress`. The stylesheet is `@cedar-design/ui-react/progress/style`.

### Progress Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `percent` | Progress percentage. Accepts a number or numeric string and normalizes it to `0`–`100`; invalid values become `0`. | `number \| string` | `0` |
| `mode` | Indicator presentation: `'line'` or `'circle'`. | `'line' \| 'circle'` | `'line'` |
| `size` | Size preset or CSS length (inherits from `ConfigProvider` when omitted). A custom line size sets thickness, and a custom circle size sets diameter. | `ProgressSize` | `-` |
| `strokeWidth` | Overrides the stroke thickness of the line track or circle ring. | `number \| string` | `-` |
| `steps` | Number of discrete segments in determinate line mode (floored and clamped to `0`–`1000`; `0` renders a continuous bar). | `number` | `0` |
| `animation` | Enables animated sheen feedback on determinate line bars. | `boolean` | `false` |
| `indeterminate` | Renders an indeterminate indicator; omits `aria-valuenow` and marks `aria-busy`. | `boolean` | `false` |
| `status` | Semantic status. A determinate value of `100` in the `'default'` status automatically uses `'success'`. | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'default'` |
| `rotate` | Additional starting rotation angle in degrees for circle mode. | `number` | `0` |

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `color` | Foreground color; accepts a CSS color string or gradient stop map. | `string \| Record<string, string>` | `-` |
| `track` | Whether to render the background track; when `false`, the track becomes transparent and omits the buffer layer. | `boolean` | `true` |
| `trackColor` | Custom background color for the track. | `string` | `-` |
| `bufferColor` | Line buffer layer color; accepts a CSS color string or gradient stop map. | `string \| Record<string, string>` | `-` |
| `showText` | Whether to display the progress label. | `boolean` | `true` |
| `textClass` | Additional CSS class name applied to the progress label element. | `string` | `-` |
| `aria-label` | Provides an accessible name directly on the `progressbar` element. | `string` | `-` |
| `aria-labelledby` | References an external element ID to give the `progressbar` an accessible name. | `string` | `-` |

### Progress Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `text` | `ReactNode \| ((scope: { percent: number }) => ReactNode)` | Custom label content (takes precedence over `children`); a render function receives the normalized `{ percent }`. |
| `children` | `ReactNode \| ((scope: { percent: number }) => ReactNode)` | Custom label content; a render function receives the normalized `{ percent }`. |

### Progress Methods

`ref` (`ProgressInstance`) points to the root `HTMLDivElement`.

## Types

```ts
import {
  Progress,
  type ProgressColor,
  type ProgressInstance,
  type ProgressMode,
  type ProgressProps,
  type ProgressSize,
  type ProgressStatus,
} from '@cedar-design/ui-react'
```

```ts
export type ProgressMode = "line" | "circle"
export type ProgressStatus = SemanticStatus
export type ProgressColor = string | Record<string, string>
export type ProgressInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                           | Default / condition                     | Affected styles                |
| ---------------------------------- | --------------------------------------- | ------------------------------ |
| `--c-progress-animation-duration`  | `1.5s`                                  | `animation`, `animation-delay` |
| `--c-progress-danger-color`        | `var(--c-sys-color-content-danger)`     | `color`                        |
| `--c-progress-default-color`       | `var(--c-sys-color-action-primary)`     | `color`                        |
| `--c-progress-font-size`           | `var(--c-sys-font-size-sm)`             | `font-size`                    |
| `--c-progress-info-color`          | `var(--c-sys-color-content-info)`       | `color`                        |
| `--c-progress-line-border-radius`  | `9999px`                                | `border-radius`                |
| `--c-progress-primary-color`       | `var(--c-sys-color-action-primary)`     | `color`                        |
| `--c-progress-secondary-color`     | `var(--c-sys-color-content-secondary)`  | `color`                        |
| `--c-progress-steps-gap`           | `var(--c-sys-space-2)`                  | `gap`                          |
| `--c-progress-success-color`       | `var(--c-sys-color-content-success)`    | `color`                        |
| `--c-progress-tertiary-color`      | `var(--c-sys-color-content-tertiary)`   | `color`                        |
| `--c-progress-text-color`          | `var(--c-sys-color-content-secondary)`  | `color`                        |
| `--c-progress-text-gap`            | `var(--c-sys-space-4)`                  | `gap`                          |
| `--c-progress-track-color`         | `var(--c-sys-color-state-hover)`        | `background`, `stroke`         |
| `--c-progress-transition-duration` | `var(--c-sys-motion-duration-standard)` | `transition`                   |
| `--c-progress-warning-color`       | `var(--c-sys-color-content-warning)`    | `color`                        |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-progress-danger-color: var(--c-sys-color-content-danger);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
