## API

Import `Scrollbar`, `ScrollbarProps`, and `ScrollbarInstance` from `@cedar-design/ui-react` or `@cedar-design/ui-react/scrollbar`. Import `@cedar-design/ui-react/scrollbar/style` when loading styles on demand.

### Scrollbar Props

Standard `HTMLDivElement` attributes (such as `id`, `dir`, `className`, `style`, `role`, `tabIndex`, and `aria-label`) apply directly to the native scrollable viewport. For keyboard scrolling, make the viewport focusable and provide an accessible name.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `type` | `'embed'` aligns rails with the viewport edges; `'track'` reserves space for visible axes outside the viewport | `'embed' \| 'track'` | `'embed'` |
| `outerClass` | Frame classes; accepts a string, a boolean class object, or arrays of these values | `OuterClass` | `-` |
| `outerStyle` | Frame styles; accepts a style object, CSS declaration string, nested style arrays, or conditional `false` | `ScrollbarOuterStyle` | `undefined` |
| `hide` | Hides both custom scrollbar rails while keeping native content scrolling available | `boolean` | `false` |
| `disableHorizontal` | Hides the horizontal custom rail while keeping native horizontal scrolling available | `boolean` | `false` |
| `disableVertical` | Hides the vertical custom rail while keeping native vertical scrolling available | `boolean` | `false` |

### Scrollbar Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content inside the scrollable viewport; its dimensions and DOM changes are observed automatically |

### Scrollbar Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onScroll` | `(event: Event) => void` | Receives the original native `Event` from the viewport. Returning a Promise does not delay scrolling |

### Scrollbar Methods

`ref` (`ScrollbarInstance`) exposes the following members and commands. Horizontal commands use the browser's native coordinate system (in Chromium RTL, horizontal offsets can be negative). A saved instance can issue commands after its retained viewport becomes visible again, while calls made when detached do not change scroll position.

| Method | Signature | Description |
| --- | --- | --- |
| `containerRef` | `readonly HTMLDivElement \| null` | The current native viewport element, or `null` when detached |
| `scrollTo` | `(options?: number \| ScrollToOptions, y?: number) => void` | Forwards two native coordinates `(x, y)` (an omitted coordinate defaults to `0` if either is provided), or forwards native `ScrollToOptions` (`left`, `top`, `behavior`) |
| `scrollTop` | `(top: number) => void` | Sets the vertical scroll offset, including `0`; the horizontal axis is left to the browser |
| `scrollLeft` | `(left: number) => void` | Sets the horizontal scroll offset, including `0`; the vertical axis is left to the browser |

## Types

```ts
import {
  Scrollbar,
  type ScrollbarInstance,
  type ScrollbarProps,
} from '@cedar-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                         | Default / condition                 | Affected styles                                                                 |
| ------------------------------------------------ | ----------------------------------- | ------------------------------------------------------------------------------- |
| `--c-scrollbar-thumb-bar-background-color`       | `var(--c-sys-color-border-subtle)`  | `background-color`                                                              |
| `--c-scrollbar-thumb-bar-background-color-hover` | `var(--c-sys-color-border-default)` | `background-color`                                                              |
| `--c-scrollbar-thumb-bar-border-radius`          | `6px`                               | `border-radius`                                                                 |
| `--c-scrollbar-thumb-bar-size`                   | `9px`                               | `height`, `margin`, `width`                                                     |
| `--c-scrollbar-track-background-color`           | `var(--c-sys-color-surface-muted)`  | `background-color`                                                              |
| `--c-scrollbar-track-border-color`               | `var(--c-sys-color-border-subtle)`  | `border-bottom`, `border-left`, `border-right`, `border-top`                    |
| `--c-scrollbar-track-border-size`                | `1px`                               | `border-bottom`, `border-left`, `border-right`, `border-top`, `margin`, `right` |
| `--c-scrollbar-track-size`                       | `15px`                              | `height`, `margin`, `width`                                                     |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-scrollbar-thumb-bar-background-color: var(--c-sys-color-border-subtle);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
