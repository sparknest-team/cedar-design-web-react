## Trigger API

Import `Trigger` and related types (`TriggerProps`, `TriggerInstance`, `TriggerEvent`, `TriggerPlacement`, `TriggerStrategy`, `TriggerPopupTranslate`, `TriggerReferenceSlotProps`, `Reference`) from `@cedar-design/ui-react/trigger` and its stylesheet from `@cedar-design/ui-react/trigger/style`.

The default trigger mode is `hover`. The reference and popup can use separate containers. Same-origin `iframe` positioning accounts for frame borders, padding, and scaling.

### Trigger and Interaction Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `-` | Controlled popup visibility. |
| `defaultOpen` | `boolean` | `false` | Initial visibility in uncontrolled mode. |
| `trigger` | `TriggerEvent \| readonly TriggerEvent[]` | `'hover'` | Trigger mode: `'hover'`, `'click'`, `'focus'`, `'contextMenu'`, `'manual'`, or an array of modes. |
| `disabled` | `boolean` | `false` | Suppress trigger interaction; an open popup closes when `disabled` becomes `true`. |
| `reference` | `HTMLElement \| SVGElement \| string` | `-` | External reference anchor supplied as an existing HTML/SVG element or CSS selector (`Reference`). |
| `mouseEnterDelay` | `number` | `100` | Delay in milliseconds before opening on mouse enter in `hover` mode. |
| `mouseLeaveDelay` | `number` | `100` | Delay in milliseconds before closing on mouse leave in `hover` mode. |
| `focusDelay` | `number` | `0` | Delay in milliseconds before opening on focus in `focus` mode. |
| `popupHoverStay` | `boolean` | `true` | Keep the popup open while the pointer hovers over the popup in `hover` mode. |
| `blurToClose` | `boolean` | `true` | Close the popup when focus leaves both the reference and popup scope in `focus` mode. |
| `closeOnClickReference` | `boolean` | `true` | Close an open popup when clicking the reference again in `click` mode. |
| `clickOutsideToClose` | `boolean` | `true` | Dismiss the popup on pointer clicks outside the reference and popup. |
| `escToClose` | `boolean` | `true` | Dismiss the top-layer popup when pressing `Escape`. |
| `restoreFocus` | `boolean` | `true` | Restore focus to the reference after closing with `Escape`. |
| `preventFocus` | `boolean` | `false` | Prevent pointer presses (`mousedown`) inside the popup from moving focus. |

### Positioning and Container Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | Mount target specified via a selector or element (defaults to the owning document's `body`), or `false` for inline placement. |
| `placement` | `TriggerPlacement` | `'bottom'` | Popup placement: `'top'`, `'top-start'`, `'top-end'`, `'bottom'`, `'bottom-start'`, `'bottom-end'`, `'left'`, `'left-start'`, `'left-end'`, `'right'`, `'right-start'`, or `'right-end'`. |
| `strategy` | `'absolute' \| 'fixed'` | `'absolute'` | CSS positioning strategy (`TriggerStrategy`). |
| `dir` | `'ltr' \| 'rtl'` | `-` | Explicit text and positioning direction; inherits from the reference anchor or `ConfigProvider` when omitted. |
| `popupOffset` | `number` | `0` | Distance in pixels between the reference and popup along the main axis. |
| `popupTranslate` | `readonly [number, number] \| Partial<Record<TriggerPlacement, readonly [number, number]>>` | `-` | Extra translation (`TriggerPopupTranslate`), accepting a `[x, y]` coordinate pair or a per-placement map. |
| `cover` | `boolean` | `false` | Overlap the reference element instead of offsetting outside its box. |
| `alignPoint` | `boolean` | `false` | Anchor the popup to the pointer coordinates captured when triggered. |
| `showArrow` | `boolean` | `false` | Display the popup arrow indicator. |
| `autoFitPosition` | `boolean` | `true` | Flip or shift placement automatically to fit within the viewport. |
| `autoFixPosition` | `boolean` | `true` | Track reference motion and size changes while open to reposition automatically (also enables reference size observation for `onResize`). |
| `autoFitPopupWidth` | `boolean` | `false` | Match the popup width to the reference width. |
| `autoFitPopupMinWidth` | `boolean` | `false` | Set the popup minimum width to the reference width. |
| `autoFitTransformOrigin` | `boolean` | `false` | Compute `transform-origin` automatically from the resolved placement. |
| `updateAtScroll` | `boolean` | `false` | Reposition the popup on ancestor scroll (can also be enabled globally via `ConfigProvider`). |
| `scrollToClose` | `boolean` | `false` | Close the popup on scroll (can also be enabled globally via `ConfigProvider`). |
| `scrollToCloseDistance` | `number` | `0` | Scroll distance threshold in pixels before closing when `scrollToClose` is enabled. |

### Presentation and Transition Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `unmountOnClose` | `boolean` | `true` | Unmount popup content after closing; set `false` to keep closed content mounted. |
| `hideEmpty` | `boolean` | `false` | Suppress opening and rendering the popup when `content` is empty. |
| `animationName` | `string` | `'trigger-fade'` | CSS transition class name prefix. |
| `duration` | `number \| { enter: number; leave: number }` | `-` | Transition duration in milliseconds (single number or separate `enter` and `leave` values); when omitted, completion callbacks wait for computed CSS motion after the destination class is applied. |
| `popupClass` | `string \| readonly unknown[] \| Record<string, unknown>` | `-` | Custom class value for the outer popup element. |
| `popupStyle` | `CSSProperties` | `-` | Custom inline style for the outer popup element. |
| `contentClass` | `string \| readonly unknown[] \| Record<string, unknown>` | `-` | Custom class value for the popup content wrapper. |
| `contentStyle` | `CSSProperties` | `-` | Custom inline style for the popup content wrapper. |
| `arrowClass` | `string \| readonly unknown[] \| Record<string, unknown>` | `-` | Custom class value for the arrow element. |
| `arrowStyle` | `CSSProperties` | `-` | Custom inline style for the arrow element. |
| `openedClass` | `string \| readonly unknown[] \| Record<string, unknown>` | `-` | Class value added to the reference element while the popup is open. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | Reference element passed as a single child. |
| `content` | `ReactNode` | Popup body content. |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | Render a custom reference using `{ open, bindReference }`, spreading `bindReference(props?)` onto the target element. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Reports the requested open state when visibility changes are triggered. |
| `onOpen` | `() => void` | Fired when the opening transition starts. |
| `onOpened` | `() => void` | Fired after the opening transition completes and position is remeasured. |
| `onClose` | `() => void` | Fired when the closing transition starts. |
| `onClosed` | `() => void` | Fired when the closing transition finishes. |
| `onClickOutside` | `(event: Event) => void` | Fired on pointer clicks outside the popup and reference while `clickOutsideToClose` is active. |
| `onResize` | `() => void` | Called with no arguments after positioning when the open popup receives a size observation for its reference (reference observation is enabled by `autoFixPosition`). |

### Instance Methods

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
