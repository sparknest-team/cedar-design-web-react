## BackTop API

Import `BackTop`, `BackTopProps`, `BackTopInstance`, `BackTopEasing`, and `BackTopTarget` from `@cedar-design/ui-react/back-top`, and its stylesheet from `@cedar-design/ui-react/back-top/style`.

`BackTop` follows its own `duration` and `easing` even when the scroll target uses `scroll-behavior: smooth`, and preserves the target's horizontal scroll position.

### BackTop Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `targetContainer` | `BackTopTarget` (`string \| HTMLElement \| (() => HTMLElement \| null \| undefined)`) | - | Selects the scroll target by CSS selector, element, or getter function; scrolls the document by default. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Sets a selector or element where the button mounts, or `false` for inline rendering. |
| `visibleHeight` | `number \| string` | `200` | Scroll threshold at which the button becomes visible (defaults to `200px`). |
| `duration` | `number` | `200` | Scroll animation duration in milliseconds; `0` or `prefers-reduced-motion: reduce` jumps immediately to the top. |
| `easing` | `BackTopEasing` (`'quartOut' \| 'linear' \| 'easeInOutCubic' \| ((progress: number) => number)`) | `'quartOut'` | Easing curve name or custom progress function for the scroll animation. |
| `right` | `number \| string` | - | Right offset position; numeric values are treated as pixels (`px`). |
| `bottom` | `number \| string` | - | Bottom offset position; numeric values are treated as pixels (`px`). |
| `elevation` | `boolean \| number` | `true` | Button shadow elevation; set to `false` to remove the shadow. |
| `aria-label` | `string` | - | Native accessible label for the button; takes precedence over `ariaLabel`. |
| `ariaLabel` | `string` | `'Back to top'` | Accessible label alias for the button. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom content rendered inside the button; renders the default back-to-top icon when omitted. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | Runs when the button is activated. |

### Instance Methods

Access instance methods via `ref` (`BackTopInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `scrollToTop` | `() => void` | Scrolls the current target container to the top using the latest committed `duration` and `easing`. The method reference can be retained while the component stays mounted. |
