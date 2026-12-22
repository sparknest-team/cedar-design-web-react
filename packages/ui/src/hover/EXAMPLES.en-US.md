`Hover` updates target inline styles or notifies a callback on pointer enter and leave, while `Hover.Overlay` (`HoverOverlay`) renders a decorative overlay driven by explicit `hovering` and `focusing` props. They can be composed independently with `useHoverOverlay` without intercepting click or keyboard semantics.

## Basic examples

### Hover and focus

Move the pointer over the button to observe the hover state, then focus with `Tab` to observe the focus state. The button keeps its own semantics: `Hover` handles `mouseenter` / `mouseleave`, while keyboard focus is forwarded via `onFocus` / `onBlur`.

<demo src="./__demos__/HoverDemo.en-US.tsx"></demo>
