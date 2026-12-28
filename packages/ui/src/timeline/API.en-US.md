## API

Import `Timeline` and `TimelineItem` (or use `Timeline.Item`) from `@cedar-design/ui-react/timeline` and its stylesheet from `@cedar-design/ui-react/timeline/style`.

### Timeline Props

`Timeline` also accepts native `HTMLAttributes<HTMLDivElement>` attributes on its root container.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `orientation` | Set vertical or horizontal timeline orientation. | `'vertical' \| 'horizontal'` | `'vertical'` |
| `mode` | Place item content on one side of the axis or alternate sides (`TimelineMode`). | `'left' \| 'right' \| 'top' \| 'bottom' \| 'alternate'` | `'left'` |
| `reverse` | Visually reverse the timeline order and update last-item line calculation accordingly. | `boolean` | `false` |
| `labelPosition` | Choose `'same'` (grouped with content) or `'relative'` (opposite side of the axis, `TimelineLabelPosition`). | `'same' \| 'relative'` | `'same'` |
| `pending` | Append a trailing pending item with a dashed line; when a string is passed, it is rendered as the default pending text. | `boolean \| string` | `false` |

### Timeline Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Timeline items, typically `Timeline.Item` (`TimelineItem`); `Fragment` wrappers are flattened when indexing items. |
| `pendingContent` | `ReactNode` | Custom content for the pending item; supplying non-empty content appends the pending item automatically and takes precedence over a `pending` string. |
| `dot` | `ReactNode` | Custom dot element for the pending item, replacing the default loading spinner. |

### Timeline Methods

`Timeline` forwards `ref` (`TimelineInstance`) to the root `HTMLDivElement` (`role="list"`).

### TimelineItem Props

`Timeline.Item` (also exported as `TimelineItem`) accepts native `HTMLAttributes<HTMLDivElement>` attributes on the item element.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `dotColor` | Custom dot color (sets `backgroundColor` when `dotType` is `'solid'` and `borderColor` when `'hollow'`). | `string` | `-` |
| `dotType` | Dot appearance (`TimelineDotType`). | `'solid' \| 'hollow'` | `'solid'` |
| `lineColor` | Custom color for the item's connecting line. | `string` | `-` |
| `lineType` | Connecting line style (`TimelineLineType`). | `'solid' \| 'dashed' \| 'dotted'` | `'solid'` |
| `contentPlacement` | Override the content side of an individual item in `alternate` mode; use `'left'` or `'right'` for vertical timelines, and `'top'` or `'bottom'` for horizontal timelines (`TimelineItemContentPlacement`). | `'left' \| 'right' \| 'top' \| 'bottom'` | `-` |

### TimelineItem Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Event content of the timeline item. |
| `label` | `ReactNode` | Timestamp or short description label for the item. |
| `dot` | `ReactNode` | Custom dot node for this item, replacing the default dot indicator when provided. |

### TimelineItem Methods

`Timeline.Item` forwards `ref` (`TimelineItemInstance`) to the item root `HTMLDivElement` (`role="listitem"`).

## Types

```ts
import {
  TimelineItem,
  Timeline,
  type TimelineDotType,
  type TimelineInstance,
  type TimelineItemContentPlacement,
  type TimelineItemInstance,
  type TimelineItemProps,
  type TimelineItemSlots,
  type TimelineLabelPosition,
  type TimelineLineType,
  type TimelineMode,
  type TimelineProps,
  type TimelineSlots,
} from '@cedar-design/ui-react'
```

```ts
export type TimelineItemContentPlacement = "left" | "right" | "top" | "bottom"
export type TimelineMode = TimelineItemContentPlacement | "alternate"
export type TimelineLabelPosition = "relative" | "same"
export type TimelineDotType = "hollow" | "solid"
export type TimelineLineType = "solid" | "dashed" | "dotted"
export type TimelineInstance = HTMLDivElement
export type TimelineItemInstance = HTMLDivElement
```

## Reading direction and keyboard interaction

`Timeline` inherits its container's reading direction (`dir`), and horizontal timelines (`orientation="horizontal"`) lay out nodes and connecting lines along LTR or RTL order. `reverse` controls visual order reversal independently; changing reading direction neither mutates item data nor toggles `reverse` automatically.

Explicit vertical `mode="left"` / `mode="right"` settings and per-item `contentPlacement` physical sides retain their physical meaning, while `mode="alternate"` continues alternating across the axis. Item `label` and custom `children` content inherit text direction naturally.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                         | Default / condition         | Affected styles                                                                                                                                                 |
| ------------------------------------------------ | --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--c-timeline-alternate-horizontal-min-height`   | `var(--c-size-50)`          | `min-height`                                                                                                                                                    |
| `--c-timeline-content-text-color`                | `var(--c-sys-color-content-primary)`     | `color`                                                                                                                                                         |
| `--c-timeline-dot-background-color`              | `var(--c-primary-6)`        | `background-color`, `border`, `color`                                                                                                                           |
| `--c-timeline-dot-background-color-hollow`       | `var(--c-sys-color-surface-default)`       | `background-color`                                                                                                                                              |
| `--c-timeline-dot-border-radius`                 | `50%`                       | `border-radius`                                                                                                                                                 |
| `--c-timeline-dot-border-width-hollow`           | `var(--c-border-width-2)`   | `border`                                                                                                                                                        |
| `--c-timeline-dot-width`                    | `var(--c-sys-space-3)`      | `bottom`, `height`, `inset-inline-start`, `left`, `margin-left`, `margin-top`, `padding-bottom`, `padding-left`, `padding-right`, `padding-top`, `top`, `width` |
| `--c-timeline-content-font-size`                 | `var(--c-sys-font-size-md)` | `bottom`, `font-size`, `height`, `line-height`, `top`                                                                                                           |
| `--c-timeline-label-font-size`                   | `var(--c-sys-font-size-xs)` | `font-size`                                                                                                                                                     |
| `--c-timeline-horizontal-dot-content-height`     | `var(--c-sys-space-3)`      | `height`, `line-height`                                                                                                                                         |
| `--c-timeline-horizontal-margin-content-spacing` | `var(--c-sys-space-6)`      | `margin-bottom`, `margin-top`, `padding-bottom`, `padding-top`                                                                                                  |
| `--c-timeline-horizontal-margin-line-left`       | `var(--c-sys-space-3)`      | `inset-inline-start`                                                                                                                                            |
| `--c-timeline-horizontal-margin-line-right`      | `var(--c-sys-space-2)`      | `inset-inline-end`                                                                                                                                              |
| `--c-timeline-item-min-height`                   | `78px`                      | `min-height`                                                                                                                                                    |
| `--c-timeline-label-relative-horizontal-margin`  | `var(--c-size-13)`          | `margin-bottom`, `margin-top`                                                                                                                                   |
| `--c-timeline-label-relative-margin`             | `var(--c-size-25)`          | `margin-left`, `margin-right`                                                                                                                                   |
| `--c-timeline-label-relative-max-width`          | `var(--c-size-25)`          | `max-width`                                                                                                                                                     |
| `--c-timeline-label-text-color`                  | `var(--c-sys-color-content-tertiary)`     | `color`                                                                                                                                                         |
| `--c-timeline-line-background-color`             | `var(--c-color-neutral-3)`  | `border-color`                                                                                                                                                  |
| `--c-timeline-size-line-width`                   | `var(--c-sys-border-width)` | `border-left-width`, `border-top-width`, `height`, `width`                                                                                                      |
| `--c-timeline-vertical-margin-content-bottom`    | `var(--c-sys-space-2)`      | `margin-bottom`                                                                                                                                                 |
| `--c-timeline-vertical-margin-content-left`      | `var(--c-sys-space-6)`      | `margin-left`, `margin-right`, `padding-left`, `padding-right`                                                                                                  |
| `--c-timeline-vertical-margin-line-bottom`       | `var(--c-sys-space-2)`      | `bottom`                                                                                                                                                        |
| `--c-timeline-vertical-margin-line-top`          | `var(--c-sys-space-2)`      | `top`                                                                                                                                                           |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-timeline-content-text-color: var(--c-sys-color-content-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
