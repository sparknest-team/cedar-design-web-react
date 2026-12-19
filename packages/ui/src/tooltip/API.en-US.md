## Tooltip API

Import `Tooltip`, `useTooltip`, and related types (`TooltipProps`, `TooltipInstance`, `TooltipSize`, `TooltipStatus`, `TooltipOptions`) from `@cedar-design/ui-react/tooltip` and its stylesheet from `@cedar-design/ui-react/tooltip/style`.

`Tooltip` inherits all interaction, positioning, and mounting options from `Trigger` (`AnchoredPopupProps`), and links the reference element to visible non-empty tooltip content (`role="tooltip"`) through `aria-describedby`. The table below lists `Tooltip`-specific props along with inherited `Trigger` options whose defaults differ in `Tooltip` (see `Trigger` API for the full positioning and interaction reference).

### Tooltip Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'xs' \| 'md'` | `'md'` | Tooltip size (`TooltipSize`). |
| `status` | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` | Semantic status palette (`TooltipStatus`). |
| `color` | `string` | `-` | Custom background color for both the tooltip panel and its arrow. |
| `textColor` | `string` | `-` | Custom text color for the tooltip content. |
| `hideEmpty` | `boolean` | `true` | Hide empty tooltip content by default. |
| `trigger` | `TriggerEvent \| readonly TriggerEvent[]` | `['hover', 'focus']` | Trigger modes; defaults to hover and focus. |
| `placement` | `TriggerPlacement` | `'top'` | Placement relative to the reference; defaults to top. |
| `showArrow` | `boolean` | `true` | Show the tooltip arrow indicator. |
| `popupOffset` | `number` | `10` | Gap in pixels between the reference and tooltip. |
| `autoFitTransformOrigin` | `boolean` | `true` | Compute `transform-origin` automatically from the resolved placement. |
| `unmountOnClose` | `boolean` | `true` | Unmount tooltip content when closed. |
| `open` | `boolean` | `-` | Controlled visibility state. |
| `defaultOpen` | `boolean` | `false` | Initial visibility in uncontrolled mode. |
| `disabled` | `boolean` | `false` | Disable tooltip trigger interactions. |
| `reference` | `HTMLElement \| SVGElement \| string` | `-` | External reference element or CSS selector. |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | Mounting container selector or element, or `false` for inline mounting. |

### Tooltip Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | Single child element used as the tooltip reference. |
| `content` | `ReactNode` | Tooltip popup content. |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | Custom reference renderer receiving `{ open, bindReference }`. |

### Tooltip Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fired when a visibility change is requested. |
| `onOpen` | `() => void` | Fired when the opening transition starts. |
| `onOpened` | `() => void` | Fired after the opening transition completes and position is remeasured. |
| `onClose` | `() => void` | Fired when the closing transition starts. |
| `onClosed` | `() => void` | Fired when the closing transition completes. |
| `onClickOutside` | `(event: Event) => void` | Fired on pointer clicks outside the reference and tooltip. |
| `onResize` | `() => void` | Fired after repositioning when the open tooltip observes a reference size change. |

### Tooltip Instance Methods

Access `TooltipInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Clear pending delay timers and request the tooltip to open. |
| `close` | `() => void` | Clear pending delay timers and request the tooltip to close. |
| `resize` | `() => void` | Remeasure and reposition the open tooltip popup. |
| `focusReference` | `() => void` | Focus the reference element; can be called in the same handler after `setReference()` to focus the new anchor. |
| `setReference` | `(target?: Reference) => void` | Set or clear a dynamic reference anchor; `getReference()` and `focusReference()` can use the new anchor immediately in the same handler. |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | Return the currently resolved reference DOM element. |
| `isTopLayer` | `(event?: Event) => boolean` | Check whether this open tooltip is the top-most active layer in its document. |

### useTooltip Options

`useTooltip(value: string | TooltipOptions)` attaches a tooltip to an element: pass a text string, a `{ content, placement }` object, or `{ ellipsis: true }` to show an overflow hint only when text overflows (observing text mutations and element resizes automatically, and adding `className: "text-ellipsis"` in `referenceProps`). Apply `referenceProps` to the target element and render the returned `tooltip` node in the same React tree.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `string` | `-` | Static tooltip text (used when `ellipsis` is not `true`). |
| `placement` | `TriggerPlacement` | `'top'` | Tooltip placement (fixed to `'top'` when `ellipsis: true`). |
| `ellipsis` | `boolean` | `false` | When `true`, measures text overflow and shows the element's text content only when clipped. |
