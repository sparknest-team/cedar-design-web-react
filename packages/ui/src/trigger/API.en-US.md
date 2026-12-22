## API

Import `Trigger` and related types (`TriggerProps`, `TriggerInstance`, `TriggerEvent`, `TriggerPlacement`, `TriggerStrategy`, `TriggerPopupTranslate`, `TriggerReferenceSlotProps`, `Reference`) from `@cedar-design/ui-react/trigger` and its stylesheet from `@cedar-design/ui-react/trigger/style`.

The default trigger mode is `hover`. The reference and popup can use separate containers. Same-origin `iframe` positioning accounts for frame borders, padding, and scaling.

### Trigger Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `open` | Controlled popup visibility. | `boolean` | `-` |
| `defaultOpen` | Initial visibility in uncontrolled mode. | `boolean` | `false` |
| `trigger` | Trigger mode: `'hover'`, `'click'`, `'focus'`, `'contextMenu'`, `'manual'`, or an array of modes. | `TriggerEvent \| readonly TriggerEvent[]` | `'hover'` |
| `disabled` | Suppress trigger interaction; an open popup closes when `disabled` becomes `true`. | `boolean` | `false` |
| `reference` | External reference anchor supplied as an existing HTML/SVG element or CSS selector (`Reference`). | `HTMLElement \| SVGElement \| string` | `-` |
| `mouseEnterDelay` | Delay in milliseconds before opening on mouse enter in `hover` mode. | `number` | `100` |
| `mouseLeaveDelay` | Delay in milliseconds before closing on mouse leave in `hover` mode. | `number` | `100` |
| `focusDelay` | Delay in milliseconds before opening on focus in `focus` mode. | `number` | `0` |
| `popupHoverStay` | Keep the popup open while the pointer hovers over the popup in `hover` mode. | `boolean` | `true` |
| `blurToClose` | Close the popup when focus leaves both the reference and popup scope in `focus` mode. | `boolean` | `true` |
| `closeOnClickReference` | Close an open popup when clicking the reference again in `click` mode. | `boolean` | `true` |
| `clickOutsideToClose` | Dismiss the popup on pointer clicks outside the reference and popup. | `boolean` | `true` |
| `escToClose` | Dismiss the top-layer popup when pressing `Escape`. | `boolean` | `true` |
| `restoreFocus` | Restore focus to the reference after closing with `Escape`. | `boolean` | `true` |
| `preventFocus` | Prevent pointer presses (`mousedown`) inside the popup from moving focus. | `boolean` | `false` |

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `popupContainer` | Mount target specified via a selector or element (defaults to the owning document's `body`), or `false` for inline placement. | `string \| HTMLElement \| false` | `-` |
| `placement` | Popup placement: `'top'`, `'top-start'`, `'top-end'`, `'bottom'`, `'bottom-start'`, `'bottom-end'`, `'left'`, `'left-start'`, `'left-end'`, `'right'`, `'right-start'`, or `'right-end'`. | `TriggerPlacement` | `'bottom'` |
| `strategy` | CSS positioning strategy (`TriggerStrategy`). | `'absolute' \| 'fixed'` | `'absolute'` |
| `dir` | Explicit text and positioning direction; inherits from the reference anchor or `ConfigProvider` when omitted. | `'ltr' \| 'rtl'` | `-` |
| `popupOffset` | Distance in pixels between the reference and popup along the main axis. | `number` | `0` |
| `popupTranslate` | Extra translation (`TriggerPopupTranslate`), accepting a `[x, y]` coordinate pair or a per-placement map. | `readonly [number, number] \| Partial<Record<TriggerPlacement, readonly [number, number]>>` | `-` |
| `cover` | Overlap the reference element instead of offsetting outside its box. | `boolean` | `false` |
| `alignPoint` | Anchor the popup to the pointer coordinates captured when triggered. | `boolean` | `false` |
| `showArrow` | Display the popup arrow indicator. | `boolean` | `false` |
| `autoFitPosition` | Flip or shift placement automatically to fit within the viewport. | `boolean` | `true` |
| `autoFixPosition` | Track reference motion and size changes while open to reposition automatically (also enables reference size observation for `onResize`). | `boolean` | `true` |
| `autoFitPopupWidth` | Match the popup width to the reference width. | `boolean` | `false` |
| `autoFitPopupMinWidth` | Set the popup minimum width to the reference width. | `boolean` | `false` |
| `autoFitTransformOrigin` | Compute `transform-origin` automatically from the resolved placement. | `boolean` | `false` |
| `updateAtScroll` | Reposition the popup on ancestor scroll (can also be enabled globally via `ConfigProvider`). | `boolean` | `false` |
| `scrollToClose` | Close the popup on scroll (can also be enabled globally via `ConfigProvider`). | `boolean` | `false` |
| `scrollToCloseDistance` | Scroll distance threshold in pixels before closing when `scrollToClose` is enabled. | `number` | `0` |

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `unmountOnClose` | Unmount popup content after closing; set `false` to keep closed content mounted. | `boolean` | `true` |
| `hideEmpty` | Suppress opening and rendering the popup when `content` is empty. | `boolean` | `false` |
| `animationName` | CSS transition class name prefix. | `string` | `'trigger-fade'` |
| `duration` | Transition duration in milliseconds (single number or separate `enter` and `leave` values); when omitted, completion callbacks wait for computed CSS motion after the destination class is applied. | `number \| { enter: number; leave: number }` | `-` |
| `popupClass` | Custom class value for the outer popup element. | `string \| readonly unknown[] \| Record<string, unknown>` | `-` |
| `popupStyle` | Custom inline style for the outer popup element. | `CSSProperties` | `-` |
| `contentClass` | Custom class value for the popup content wrapper. | `string \| readonly unknown[] \| Record<string, unknown>` | `-` |
| `contentStyle` | Custom inline style for the popup content wrapper. | `CSSProperties` | `-` |
| `arrowClass` | Custom class value for the arrow element. | `string \| readonly unknown[] \| Record<string, unknown>` | `-` |
| `arrowStyle` | Custom inline style for the arrow element. | `CSSProperties` | `-` |
| `openedClass` | Class value added to the reference element while the popup is open. | `string \| readonly unknown[] \| Record<string, unknown>` | `-` |

### Trigger Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | Reference element passed as a single child. |
| `content` | `ReactNode` | Popup body content. |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | Render a custom reference using `{ open, bindReference }`, spreading `bindReference(props?)` onto the target element. |

### Trigger Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Reports the requested open state when visibility changes are triggered. |
| `onOpen` | `() => void` | Fired when the opening transition starts. |
| `onOpened` | `() => void` | Fired after the opening transition completes and position is remeasured. |
| `onClose` | `() => void` | Fired when the closing transition starts. |
| `onClosed` | `() => void` | Fired when the closing transition finishes. |
| `onClickOutside` | `(event: Event) => void` | Fired on pointer clicks outside the popup and reference while `clickOutsideToClose` is active. |
| `onResize` | `() => void` | Called with no arguments after positioning when the open popup receives a size observation for its reference (reference observation is enabled by `autoFixPosition`). |

### Trigger Methods

Access `TriggerInstance` (aliased as `TriggerExpose`) via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Clear pending timers and request the popup to open. |
| `close` | `() => void` | Clear pending timers and request the popup to close. |
| `resize` | `() => void` | Remeasure and reposition the currently open popup. |
| `focusReference` | `() => void` | Focus the connected reference element without scrolling. Can be called in the same event handler immediately after `setReference()` to focus the new anchor. |
| `setReference` | `(target?: Reference) => void` | Override or clear the dynamic reference anchor; `getReference()` and `focusReference()` immediately reflect the new anchor within the same handler. |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | Return the currently resolved reference DOM element. |
| `isTopLayer` | `(event?: Event) => boolean` | Check whether this open popup owns top-layer dismissal in its document. |

## Types

```ts
import {
  Trigger,
  type TriggerEvent,
  type TriggerExpose,
  type TriggerInstance,
  type TriggerPlacement,
  type TriggerPopupTranslate,
  type TriggerProps,
  type TriggerReference,
  type TriggerReferenceSlotProps,
  type TriggerSlots,
  type TriggerStrategy,
} from '@cedar-design/ui-react'
```

```ts
export type TriggerReference = HTMLElement | SVGElement | string
```

## Keyboard and accessibility

`trigger="focus"` supports keyboard focus activation, and `escToClose` restricts `Escape` dismissal to the topmost active layer in the owning document (`isTopLayer`). `Trigger` itself does not set `role`, `aria-describedby`, or business labels on the anchor—higher-level semantic components such as `Tooltip`, `Popover`, and `Menu` supply the appropriate ARIA attributes.

With focus triggering, a single outside pointer press that causes both blur and an outside click requests closure only once (`onOpenChange(false)`). If a controlled parent keeps `open={true}`, subsequent independent outside clicks request closure again, while `onClickOutside` continues to report outside pointer events.

## Reference event and attribute binding

When a single host element (or a component forwarding props and `ref` to its root DOM element) is passed as `children`, `Trigger` clones the element to merge `ref`, `openedClass`, semantic ARIA attributes, and `onClick`, `onContextMenu`, `onMouseEnter`, `onMouseLeave`, `onFocus`, and `onBlur` handlers directly onto the reference element rather than the popup. Authored handlers on the child run first (respecting `event.preventDefault()` and `event.stopPropagation()`), and `Promise` values returned from event handlers never drive popup opening or loading state.

When targeting an external `reference` element or CSS selector, `Trigger` attaches native `click`, `contextmenu`, `mouseenter`, `mouseleave`, `focusin`, and `focusout` listeners after mounting and removes them when the anchor changes or the component unmounts. When the interactive trigger sits inside wrapper markup or a multi-node layout, use `renderReference={({ open, bindReference }) => ...}` and spread `{...bindReference(ownProps)}` onto the single native reference element—passing `ownProps` into `bindReference` merges `aria-describedby` IDs during server rendering as well as on the client.

`aria-describedby` tokens contributed by semantic overlays merge and deduplicate with existing descriptions on the reference element. When multiple `Trigger`-based overlays share one element, their description IDs are combined; unmounting one removes only the IDs owned by that instance, and unmounting the last restores the latest attribute value written by the application.

`strategy="fixed"` accounts for `fixed` containing blocks created by ancestor `transform`, `filter`, `perspective`, or `contain` styles as well as axis-aligned scaling (rotated or skewed coordinate systems are not guaranteed). For accessible same-origin `iframe` references, the reference and popup documents share coordinate conversion and event listeners; cross-origin or unrelated browsing contexts are unsupported. With `updateAtScroll`, scrolling either document or any scrollable ancestor repositions the popup.

When a popup is mounted inside a closed `ShadowRoot` (`mode: 'closed'`) in the same document, `Trigger` still distinguishes inside-popup clicks from outside clicks; clicks passing through the closed-root host are classified on a subsequent task, so account for this if application logic depends on exact dismissal timing. When a reference is projected via `<slot>` into a scroll container inside a closed `ShadowRoot`, the outer `Trigger` cannot observe that internal container automatically—call `resize()` on the `TriggerInstance` `ref` on internal scroll or slot changes (and call `close()` internally if scroll-to-close is needed, cleaning up listeners on unmount). A popup mounted inside an `iframe` remains clipped by that `iframe`'s viewport even when cross-document coordinates are computed accurately.

## CSS Variables

Tooltip/Popover define arrow appearance themselves. Override their component variables rather than Trigger arrow-background.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                             | Default / condition                   | Affected styles    |
| ------------------------------------ | ------------------------------------- | ------------------ |
| `--c-trigger-arrow-background-color` | `var(--c-sys-color-surface-overlay)`  | `background-color` |
| `--c-trigger-arrow-border-radius`    | `var(--c-sys-radius-sm)`              | `border-radius`    |
| `--c-trigger-arrow-size`             | `var(--c-sys-space-4)`                | `height`, `width`  |
| `--c-trigger-transition-duration`    | `var(--c-sys-motion-duration-fast)`   | `transition`       |
| `--c-trigger-transition-easing`      | `var(--c-sys-motion-easing-standard)` | `transition`       |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-trigger-arrow-background-color: var(--c-sys-color-surface-overlay);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
