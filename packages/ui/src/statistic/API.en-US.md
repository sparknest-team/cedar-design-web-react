## API

Import `Statistic`, `StatisticProps`, and `StatisticInstance` from `@cedar-design/ui-react/statistic`. The stylesheet is `@cedar-design/ui-react/statistic/style`.

### Statistic Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Statistic value, accepting a finite number, string, or `Date`. When `value` is omitted, `children` is rendered if present; otherwise `placeholder` is shown. Non-finite numbers log a warning in development. | `number \| string \| Date` | - |
| `format` | `dayjs` format string applied when `value` is a valid `Date`. | `string` | `'HH:mm:ss'` |
| `placeholder` | Placeholder text shown when `value` is `undefined` and no `children` content is provided. | `string` | - |
| `precision` | Decimal precision for numeric values (integer from `0` to `100`). Formatting changes retain current animation progress. | `number` | `0` |
| `separator` | Custom thousands group separator, taking effect when `showGroupSeparator` is enabled. | `string` | `','` |
| `showGroupSeparator` | Whether to group integer digits with a thousands separator. | `boolean` | `false` |
| `tabularNums` | Whether to enable tabular numerals (`tabular-nums`) on the value container. | `boolean` | `false` |
| `valueStyle` | Inline CSS styles applied to the value element. | `CSSProperties` | - |
| `animation` | Whether to animate finite numeric values. | `boolean` | `false` |
| `animationDuration` | Animation duration in milliseconds (non-negative finite number). | `number` | `2000` |
| `valueFrom` | Starting value for numeric animation; defaults to `0` when omitted. | `number` | - |
| `start` | Controls animation playback. Setting `start` to `false` pauses; setting it back to `true` replays from the configured origin (`valueFrom ?? 0`). | `boolean` | `true` |

### Statistic Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Heading content displayed above the statistic value. |
| `prefix` | `ReactNode` | Leading affix rendered before the value (omitted when showing `placeholder`). |
| `suffix` | `ReactNode` | Trailing affix rendered after the value (omitted when showing `placeholder`). |
| `extra` | `ReactNode` | Supplementary content rendered beside or below the value area. |
| `children` | `ReactNode` | Custom content rendered in place of the value when `value` is `undefined`. |

### Statistic Methods

`ref` (`StatisticInstance`) points to the root `HTMLDivElement` element.

## Types

```ts
import {
  Statistic,
  type StatisticInstance,
  type StatisticProps,
  type StatisticSlots,
} from '@cedar-design/ui-react'
```

```ts
export type StatisticInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                            | Default / condition                    | Affected styles       |
| ----------------------------------- | -------------------------------------- | --------------------- |
| `--c-statistic-decimal-font-size`   | `inherit`                              | `font-size`           |
| `--c-statistic-extra-color`         | `var(--c-sys-color-content-secondary)` | `color`               |
| `--c-statistic-extra-font-size`     | `var(--c-sys-font-size-md)`            | `font-size`           |
| `--c-statistic-extra-margin-top`    | `var(--c-sys-space-4)`                 | `margin-top`          |
| `--c-statistic-prefix-color`        | `var(--c-sys-color-content-secondary)` | `color`               |
| `--c-statistic-prefix-font-size`    | `14px`                                 | `font-size`           |
| `--c-statistic-prefix-spacing`      | `var(--c-sys-space-1)`                 | `margin-inline-end`   |
| `--c-statistic-suffix-color`        | `var(--c-sys-color-content-secondary)` | `color`               |
| `--c-statistic-suffix-font-size`    | `14px`                                 | `font-size`           |
| `--c-statistic-suffix-spacing`      | `var(--c-sys-space-1)`                 | `margin-inline-start` |
| `--c-statistic-title-color`         | `var(--c-sys-color-content-secondary)` | `color`               |
| `--c-statistic-title-font-size`     | `var(--c-sys-font-size-md)`            | `font-size`           |
| `--c-statistic-title-margin-bottom` | `var(--c-sys-space-4)`                 | `margin-bottom`       |
| `--c-statistic-value-color`         | `var(--c-sys-color-content-primary)`   | `color`               |
| `--c-statistic-value-font-size`     | `26px`                                 | `font-size`           |
| `--c-statistic-value-font-weight`   | `var(--c-sys-font-weight-medium)`      | `font-weight`         |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-statistic-decimal-font-size: inherit;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
