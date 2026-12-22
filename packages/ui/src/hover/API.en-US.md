## API

Import `Hover`, `HoverOverlay`, `useHoverOverlay`, and their types from `@cedar-design/ui-react/hover`, and import `@cedar-design/ui-react/hover/style` when using the overlay. `Hover` binds pointer hover behavior to an existing HTML element; attach the supplied callback `ref` to the host element.

### Hover Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | CSS property map or callback receiving `true` on mouse enter and `false` on leave. A style map temporarily overrides inline styles, restoring previous values and priorities on leave (when a style map includes both a shorthand and a longhand, leaving restores the original declarations for both). An active callback also receives `false` when its host is removed or becomes ineligible for `device`. | `HoverValue` (`CSSProperties \| Record<string, string \| number \| null \| undefined> \| ((hovering: boolean) => void)`) | - |
| `device` | Limits the binding to desktop or mobile based on the owning document's user agent; covers both by default. | `'desktop' \| 'mobile'` | - |

### Hover Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `(ref: (element: HTMLElement \| null) => void) => ReactNode` | Required render function receiving the callback `ref` to attach to the host element. |

### HoverOverlay Props

`HoverOverlay` and `Hover.Overlay` expose the same decorative `span` (`aria-hidden="true"`). Place it inside a positioned host container.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `hovering` | Controls hover overlay opacity independently of `focusing`. | `boolean` | `false` |
| `focusing` | Controls focus overlay opacity independently of `hovering`. | `boolean` | `false` |

### HoverOverlay Methods

`ref` (`HoverOverlayInstance`, `HTMLSpanElement`) refers to the decorative overlay `span` element.

### Hover Hooks

| Method | Signature | Description |
| --- | --- | --- |
| `useHoverOverlay` | `() => { hovering: boolean; handleHovering: (hovering: boolean) => void }` | Returns `hovering` and `handleHovering` to pair `HoverOverlay` with `Hover`; manage `focusing` state independently. |

## Types

```ts
import {
  HoverOverlay,
  Hover,
  useHoverOverlay,
  type HoverHTMLElement,
  type HoverInstance,
  type HoverOverlayInstance,
  type HoverOverlayProps,
  type HoverProps,
  type HoverValue,
} from '@cedar-design/ui-react'
```

```ts
export type HoverValue = | CSSProperties | Record<string, string | number | null | undefined> | ((hovering: boolean) => void)
export type HoverHTMLElement = HTMLElement
export type HoverInstance = InstanceType<typeof Hover>
export type HoverOverlayInstance = HTMLSpanElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                             | Default / condition                 | Affected styles |
| ------------------------------------ | ----------------------------------- | --------------- |
| `--c-hover-overlay-focusing-opacity` | `0.12`                              | `opacity`       |
| `--c-hover-overlay-opacity`          | `0.04`                              | `opacity`       |
| `--c-hover-transition-duration`      | `var(--c-sys-motion-duration-fast)` | `transition`    |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-hover-overlay-focusing-opacity: 0.12;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
