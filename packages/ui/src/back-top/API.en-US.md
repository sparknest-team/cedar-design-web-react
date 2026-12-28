## API

Import `BackTop`, `BackTopProps`, `BackTopInstance`, `BackTopEasing`, and `BackTopTarget` from `@cedar-design/ui-react/back-top`, and its stylesheet from `@cedar-design/ui-react/back-top/style`.

`BackTop` follows its own `duration` and `easing` even when the scroll target uses `scroll-behavior: smooth`, and preserves the target's horizontal scroll position.

### BackTop Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `targetContainer` | Selects the scroll target by CSS selector, element, or getter function; scrolls the document by default. | `BackTopTarget` (`string \| HTMLElement \| (() => HTMLElement \| null \| undefined)`) | - |
| `popupContainer` | Sets a selector or element where the button mounts, or `false` for inline rendering. | `string \| HTMLElement \| false` | - |
| `visibleHeight` | Scroll threshold at which the button becomes visible (defaults to `200px`). | `number \| string` | `200` |
| `duration` | Scroll animation duration in milliseconds; `0` or `prefers-reduced-motion: reduce` jumps immediately to the top. | `number` | `200` |
| `easing` | Easing curve name or custom progress function for the scroll animation. | `BackTopEasing` (`'quartOut' \| 'linear' \| 'easeInOutCubic' \| ((progress: number) => number)`) | `'quartOut'` |
| `right` | Right offset position; numeric values are treated as pixels (`px`). | `number \| string` | - |
| `bottom` | Bottom offset position; numeric values are treated as pixels (`px`). | `number \| string` | - |
| `elevation` | Button shadow elevation; set to `false` to remove the shadow. | `boolean \| number` | `true` |
| `aria-label` | Native accessible label for the button; takes precedence over `ariaLabel`. | `string` | - |
| `ariaLabel` | Accessible label alias for the button. | `string` | `'Back to top'` |

### BackTop Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom content rendered inside the button; renders the default back-to-top icon when omitted. |

### BackTop Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | Runs when the button is activated. |

### BackTop Methods

Access instance methods via `ref` (`BackTopInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `scrollToTop` | `() => void` | Scrolls the current target container to the top using the latest committed `duration` and `easing`. The method reference can be retained while the component stays mounted. |

## Types

```ts
import {
  BackTop,
  type BackTopEasing,
  type BackTopInstance,
  type BackTopProps,
  type BackTopTarget,
} from '@cedar-design/ui-react'
```

```ts
export type BackTopEasing = "linear" | "quartOut" | "easeInOutCubic" | ((progress: number) => number)
export type BackTopTarget = string | HTMLElement | (() => HTMLElement | null | undefined)
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                              | Default / condition                 | Affected styles   |
| ------------------------------------- | ----------------------------------- | ----------------- |
| `--c-back-top-background-color`       | `var(--c-sys-color-surface-raised)` | `background`      |
| `--c-back-top-bottom`                 | `40px`                              | `bottom`          |
| `--c-back-top-button-border-radius`   | `50%`                               | `border-radius`   |
| `--c-back-top-button-size`            | `var(--c-sys-control-touch-target)` | `height`, `width` |
| `--c-back-top-color-focus`            | `var(--c-sys-color-action-primary)` | Component styling |
| `--c-back-top-focus-offset`           | `2px`                               | Component styling |
| `--c-back-top-focus-width`            | `2px`                               | Component styling |
| `--c-back-top-font-size`              | `var(--c-sys-font-size-md)`         | `font-size`       |
| `--c-back-top-background-color-hover` | `var(--c-sys-color-state-hover)`    | `background`      |
| `--c-back-top-icon-size`              | `20px`                              | `height`, `width` |
| `--c-back-top-right`                  | `40px`                              | `right`           |
| `--c-back-top-text-color`             | `var(--c-sys-color-content-brand)`  | `color`           |
| `--c-back-top-z-index`                | `var(--c-z-index-local-sticky)`     | `z-index`         |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-back-top-background-color: var(--c-sys-color-surface-raised);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
