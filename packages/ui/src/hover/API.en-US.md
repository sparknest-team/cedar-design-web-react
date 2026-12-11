## Hover API

Import `Hover`, `HoverOverlay`, `useHoverOverlay`, and their types from `@cedar-design/ui-react/hover`, and import `@cedar-design/ui-react/hover/style` when using the overlay. `Hover` binds pointer hover behavior to an existing HTML element; attach the supplied callback `ref` to the host element.

### Hover Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `HoverValue` (`CSSProperties \| Record<string, string \| number \| null \| undefined> \| ((hovering: boolean) => void)`) | - | CSS property map or callback receiving `true` on mouse enter and `false` on leave. A style map temporarily overrides inline styles, restoring previous values and priorities on leave (when a style map includes both a shorthand and a longhand, leaving restores the original declarations for both). An active callback also receives `false` when its host is removed or becomes ineligible for `device`. |
| `device` | `'desktop' \| 'mobile'` | - | Limits the binding to desktop or mobile based on the owning document's user agent; covers both by default. |

### Hover Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `(ref: (element: HTMLElement \| null) => void) => ReactNode` | Required render function receiving the callback `ref` to attach to the host element. |

### HoverOverlay Props

`HoverOverlay` and `Hover.Overlay` expose the same decorative `span` (`aria-hidden="true"`). Place it inside a positioned host container.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hovering` | `boolean` | `false` | Controls hover overlay opacity independently of `focusing`. |
| `focusing` | `boolean` | `false` | Controls focus overlay opacity independently of `hovering`. |

### HoverOverlay Ref

`ref` (`HoverOverlayInstance`, `HTMLSpanElement`) refers to the decorative overlay `span` element.

### Hooks

| Method | Signature | Description |
| --- | --- | --- |
| `useHoverOverlay` | `() => { hovering: boolean; handleHovering: (hovering: boolean) => void }` | Returns `hovering` and `handleHovering` to pair `HoverOverlay` with `Hover`; manage `focusing` state independently. |

### Style Variables

| Variable | Default | Description |
| --- | --- | --- |
| `--c-hover-overlay-opacity` | `0.04` | Overlay opacity while hovered. |
| `--c-hover-overlay-focusing-opacity` | `0.12` | Overlay opacity while focused. |
| `--c-hover-transition-duration` | `var(--c-sys-motion-duration-fast)` | Overlay opacity transition duration. |
