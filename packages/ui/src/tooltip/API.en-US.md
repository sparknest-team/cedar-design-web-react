## API

Import `Tooltip`, `useTooltip`, and related types (`TooltipProps`, `TooltipInstance`, `TooltipSize`, `TooltipStatus`, `TooltipOptions`) from `@cedar-design/ui-react/tooltip` and its stylesheet from `@cedar-design/ui-react/tooltip/style`.

`Tooltip` inherits all interaction, positioning, and mounting options from `Trigger` (`AnchoredPopupProps`), and links the reference element to visible non-empty tooltip content (`role="tooltip"`) through `aria-describedby`. The table below lists `Tooltip`-specific props along with inherited `Trigger` options whose defaults differ in `Tooltip` (see `Trigger` API for the full positioning and interaction reference).

### Tooltip Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `size` | Tooltip size (`TooltipSize`). | `'xs' \| 'md'` | `'md'` |
| `status` | Semantic status palette (`TooltipStatus`). | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `color` | Custom background color for both the tooltip panel and its arrow. | `string` | `-` |
| `textColor` | Custom text color for the tooltip content. | `string` | `-` |
| `hideEmpty` | Hide empty tooltip content by default. | `boolean` | `true` |
| `trigger` | Trigger modes; defaults to hover and focus. | `TriggerEvent \| readonly TriggerEvent[]` | `['hover', 'focus']` |
| `placement` | Placement relative to the reference; defaults to top. | `TriggerPlacement` | `'top'` |
| `showArrow` | Show the tooltip arrow indicator. | `boolean` | `true` |
| `popupOffset` | Gap in pixels between the reference and tooltip. | `number` | `10` |
| `autoFitTransformOrigin` | Compute `transform-origin` automatically from the resolved placement. | `boolean` | `true` |
| `unmountOnClose` | Unmount tooltip content when closed. | `boolean` | `true` |
| `open` | Controlled visibility state. | `boolean` | `-` |
| `defaultOpen` | Initial visibility in uncontrolled mode. | `boolean` | `false` |
| `disabled` | Disable tooltip trigger interactions. | `boolean` | `false` |
| `reference` | External reference element or CSS selector. | `HTMLElement \| SVGElement \| string` | `-` |
| `popupContainer` | Mounting container selector or element, or `false` for inline mounting. | `string \| HTMLElement \| false` | `-` |

### Tooltip Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | Single child element used as the tooltip reference. |
| `content` | `ReactNode` | Tooltip popup content. |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | Custom reference renderer receiving `{ open, bindReference }`. |

### Tooltip Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fired when a visibility change is requested. |
| `onOpen` | `() => void` | Fired when the opening transition starts. |
| `onOpened` | `() => void` | Fired after the opening transition completes and position is remeasured. |
| `onClose` | `() => void` | Fired when the closing transition starts. |
| `onClosed` | `() => void` | Fired when the closing transition completes. |
| `onClickOutside` | `(event: Event) => void` | Fired on pointer clicks outside the reference and tooltip. |
| `onResize` | `() => void` | Fired after repositioning when the open tooltip observes a reference size change. |

### Tooltip Methods

Access `TooltipInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Clear pending delay timers and request the tooltip to open. |
| `close` | `() => void` | Clear pending delay timers and request the tooltip to close. |
| `resize` | `() => void` | Remeasure and reposition the open tooltip popup. |
| `focusReference` | `() => void` | Focus the reference element; can be called in the same handler after `setReference()` to focus the new anchor. |
| `setReference` | `(target?: TriggerReference) => void` | Set or clear a dynamic reference anchor; `getReference()` and `focusReference()` can use the new anchor immediately in the same handler. |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | Return the currently resolved reference DOM element. |
| `isTopLayer` | `(event?: Event) => boolean` | Check whether this open tooltip is the top-most active layer in its document. |

### useTooltip Options

`useTooltip(value: string | TooltipOptions)` attaches a tooltip to an element: pass a text string, a `{ content, placement }` object, or `{ ellipsis: true }` to show an overflow hint only when text overflows (observing text mutations and element resizes automatically, and adding `className: "text-ellipsis"` in `referenceProps`). Apply `referenceProps` to the target element and render the returned `tooltip` node in the same React tree.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `content` | Static tooltip text (used when `ellipsis` is not `true`). | `string` | `-` |
| `placement` | Tooltip placement (fixed to `'top'` when `ellipsis: true`). | `TriggerPlacement` | `'top'` |
| `ellipsis` | When `true`, measures text overflow and shows the element's text content only when clipped. | `boolean` | `false` |

## Types

```ts
import {
  Tooltip,
  useTooltip,
  type TooltipInstance,
  type TooltipOptions,
  type TooltipProps,
  type TooltipSize,
  type TooltipStatus,
} from '@cedar-design/ui-react'
```

```ts
export type TooltipSize = "xs" | "md"
export type TooltipStatus = "default" | "primary" | "info" | "success" | "warning" | "danger"
export type TooltipOptions = | { content: string
```

## CSS Variables

All built-in themes use opacity 1. Colored solid text follows Button on-dark in both light/dark modes. Maple dark mode retains 4px radius, 14px font and 8px/16px vertical/horizontal padding. Neutral surfaces remain dark in both modes. `color` sets content/arrow backgrounds; `text-color` sets text. Explicit content-style/arrow-style override their respective nodes. Recheck custom colors/opacity.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                      | Default / condition                     | Affected styles    |
| --------------------------------------------- | --------------------------------------- | ------------------ |
| `--c-tooltip-animation-duration`              | `var(--c-sys-motion-duration-standard)` | `transition`       |
| `--c-tooltip-backdrop-filter`                 | `var(--c-sys-backdrop-filter-popup)`    | `backdrop-filter`  |
| `--c-tooltip-background-color`                | `var(--c-sys-color-surface-tooltip)`    | `background-color` |
| `--c-tooltip-border-color`                    | `transparent`                           | `border`           |
| `--c-tooltip-border-radius`                   | `var(--c-sys-radius-sm)`                | `border-radius`    |
| `--c-tooltip-border-width`                    | `var(--c-sys-popup-border-width)`       | `border`           |
| `--c-tooltip-box-shadow`                      | `var(--c-sys-shadow-sm)`                | `box-shadow`       |
| `--c-tooltip-font-size`                       | `var(--c-sys-font-size-md)`             | `font-size`        |
| `--c-tooltip-line-height`                     | `var(--c-line-height)`                  | `line-height`      |
| `--c-tooltip-max-width`                       | `350px`                                 | `max-width`        |
| `--c-tooltip-opacity`                         | `1`                                     | `opacity`          |
| `--c-tooltip-padding-horizontal`              | `var(--c-sys-space-6)`                  | `padding`          |
| `--c-tooltip-padding-vertical`                | `var(--c-sys-space-4)`                  | `padding`          |
| `--c-tooltip-size-xs-font-size`               | `var(--c-sys-font-size-xs)`             | `font-size`        |
| `--c-tooltip-size-xs-padding-horizontal`      | `var(--c-sys-space-4)`                  | `padding`          |
| `--c-tooltip-size-xs-padding-vertical`        | `var(--c-sys-space-2)`                  | `padding`          |
| `--c-tooltip-status-danger-background-color`  | `var(--c-sys-color-status-danger)`      | `background-color` |
| `--c-tooltip-status-danger-text-color`        | `var(--c-sys-color-content-on-danger)`  | `color`            |
| `--c-tooltip-status-info-background-color`    | `var(--c-sys-color-status-info)`        | `background-color` |
| `--c-tooltip-status-info-text-color`          | `var(--c-sys-color-content-on-info)`    | `color`            |
| `--c-tooltip-status-primary-background-color` | `var(--c-sys-color-action-primary)`     | `background-color` |
| `--c-tooltip-status-primary-text-color`       | `var(--c-sys-color-content-on-action)`  | `color`            |
| `--c-tooltip-status-success-background-color` | `var(--c-sys-color-status-success)`     | `background-color` |
| `--c-tooltip-status-success-text-color`       | `var(--c-sys-color-content-on-success)` | `color`            |
| `--c-tooltip-status-warning-background-color` | `var(--c-sys-color-status-warning)`     | `background-color` |
| `--c-tooltip-status-warning-text-color`       | `var(--c-sys-color-content-on-warning)` | `color`            |
| `--c-tooltip-text-color`                      | `var(--c-sys-color-content-on-dark)`    | `color`            |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-tooltip-background-color: var(--c-sys-color-surface-tooltip);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
