## API

Import `ProgressGroup`, `ProgressGroupProps`, `ProgressGroupItem`, and `ProgressGroupInstance` from `@cedar-design/ui-react/progress-group`. The stylesheet is `@cedar-design/ui-react/progress-group/style`.

### ProgressGroup Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `items` | Segment records. Each `ProgressGroupItem` can supply `label`, `value`, `color`, `icon`, `slot`, `class`, and `tip`. Visual segment drawing is clipped to `max` capacity while item descriptions retain their logical values | `readonly ProgressGroupItem[]` | `[]` |
| `max` | Total capacity limit (falls back to `100` when not a finite positive number) | `number` | `100` |
| `mode` | Display mode: line bar or circle | `'line' \| 'circle'` | `'line'` |
| `orientation` | Line orientation when `mode` is `'line'` | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `size` | Size of the progress group | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `circleSize` | Diameter in circle mode | `number \| string` | `120` |
| `strokeWidth` | Circle stroke width (clamped between `1` and `48`) | `number` | `8` |
| `color` | Default group color; individual item `color` values override the group color | `string` | `-` |
| `showText` | Whether to display the summary text; the summary percentage is capped at `100` | `boolean` | `false` |
| `tooltip` | Whether visible segments show a tooltip on hover or focus; pressing `Escape` dismisses it | `boolean` | `true` |
| `ariaLabel` | Accessible name for the progress group (`role="group"`). Native `aria-label` and `aria-labelledby` are also forwarded. Segments use their respective item `label` | `string` | `-` |

### ProgressGroup Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderText` | `(scope: { percent: number; value: number; max: number }) => ReactNode` | Custom summary renderer receiving `percent`, `value`, and `max`. The summary `percent` is capped at `100` |
| `renderTooltip` | `(scope: { item: VisibleSegment; index: number; percent: number }) => ReactNode` | Custom tooltip renderer for the active visible segment. Receives `item`, `index`, and `percent`, where `item` also includes `displayPercent` and `offset` |
| `slots` | `Readonly<Record<string, ((scope: { item: NormalizedItem; index: number; percent: number }) => ReactNode) \| undefined>>` | Render functions for a whole legend item or its `-leading`, `-label`, and `-trailing` parts. Uses `item` as the default slot name, or a custom name specified via the item's `slot` field |

### ProgressGroup Methods

`ref` (`ProgressGroupInstance`) points to the root `HTMLDivElement`.

## Types

```ts
import {
  ProgressGroup,
  type ProgressGroupInstance,
  type ProgressGroupItem,
  type ProgressGroupMode,
  type ProgressGroupOrientation,
  type ProgressGroupProps,
} from '@cedar-design/ui-react'
```

```ts
export type ProgressGroupMode = "line" | "circle"
export type ProgressGroupOrientation = "horizontal" | "vertical"
export type ProgressGroupInstance = HTMLDivElement
```

## CSS Variables

Graphic markers default to system content-brand. Color precedence: item.color → component color → default. Check custom-color contrast; geometry tokens retain platform differences.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                      | Default / condition                     | Affected styles                                   |
| --------------------------------------------- | --------------------------------------- | ------------------------------------------------- |
| `--c-progress-group-dot-size`                 | `var(--c-sys-space-4)`                  | `height`, `width`                                 |
| `--c-progress-group-font-size`                | `var(--c-sys-font-size-sm)`             | `font-size`                                       |
| `--c-progress-group-gap`                      | `var(--c-sys-space-3)`                  | `gap`                                             |
| `--c-progress-group-item-gap`                 | `var(--c-sys-space-2)`                  | `gap`                                             |
| `--c-progress-group-muted-color`              | `var(--c-sys-color-content-secondary)`  | `color`                                           |
| `--c-progress-group-border-radius`            | `9999px`                                | `border-radius`, `clip-path`                      |
| `--c-progress-group-size-lg-thickness`        | `12px`                                  | `height`, `width`                                 |
| `--c-progress-group-size-md-thickness`        | `8px`                                   | `height`, `width`                                 |
| `--c-progress-group-size-sm-thickness`        | `4px`                                   | `height`, `width`                                 |
| `--c-progress-group-size-xl-thickness`        | `16px`                                  | `height`, `width`                                 |
| `--c-progress-group-size-xs-thickness`        | `2px`                                   | `height`, `width`                                 |
| `--c-progress-group-text-color`               | `var(--c-sys-color-content-primary)`    | `color`                                           |
| `--c-progress-group-text-font-weight`         | `var(--c-sys-font-weight-medium)`       | `font-weight`                                     |
| `--c-progress-group-tooltip-background-color` | `var(--c-sys-color-surface-tooltip)`    | `background`                                      |
| `--c-progress-group-tooltip-color`            | `var(--c-sys-color-content-on-dark)`    | `color`                                           |
| `--c-progress-group-tooltip-duration`         | `var(--c-sys-motion-duration-fast)`     | `animation`                                       |
| `--c-progress-group-tooltip-font-size`        | `var(--c-sys-font-size-xs)`             | `font-size`                                       |
| `--c-progress-group-tooltip-line-height`      | `1.4`                                   | `line-height`                                     |
| `--c-progress-group-tooltip-max-width`        | `240px`                                 | `max-width`                                       |
| `--c-progress-group-tooltip-offset`           | `var(--c-sys-space-4)`                  | `bottom`, `height`, `inset-inline-start`, `width` |
| `--c-progress-group-tooltip-padding`          | `5px var(--c-sys-space-4)`              | `padding`                                         |
| `--c-progress-group-tooltip-border-radius`    | `var(--c-sys-radius-md)`                | `border-radius`                                   |
| `--c-progress-group-track-color`              | `var(--c-sys-color-state-hover)`        | `background`, `stroke`                            |
| `--c-progress-group-transition-duration`      | `var(--c-sys-motion-duration-standard)` | `animation`, `transition`                         |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-progress-group-dot-size: var(--c-sys-space-4);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
