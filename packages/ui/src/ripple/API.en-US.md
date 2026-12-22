## API

Import `Ripple`, `useRippleRef`, `RippleProps`, `RippleDirectiveValue`, and `RippleInstance` from `@cedar-design/ui-react/ripple`. The stylesheet is `@cedar-design/ui-react/ripple/style`. `Ripple` adds visual feedback to an existing HTML host; use a native interactive element for actions.

### Ripple Props

`Context.enableRipple` globally controls whether subsequent waves can start.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `color` | Sets the color of newly created waves; defaults to the `--c-ripple-color` CSS variable | `string` | `-` |
| `disabled` | Turns off the visual effect for the host while keeping native clicks and keyboard activation available | `boolean` | `false` |

### Ripple Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `(ref: (node: HTMLElement \| null) => void) => ReactNode` | Render function that receives the `ref` callback for the host HTML element |

### Ripple Hooks

| Hook | Signature | Description |
| --- | --- | --- |
| `useRippleRef` | `<T extends HTMLElement = HTMLElement>(options?: RippleDirectiveValue) => (node: T \| null) => void` | Returns a `ref` callback for an HTML element. `options` accepts the same `color` and `disabled` settings as `Ripple` |

### Ripple Methods

`Ripple` renders no extra wrapper node and binds directly to the host element via the `children` render prop callback or `useRippleRef`. `RippleInstance` corresponds to `HTMLElement`.

## Types

```ts
import {
  useRippleRef,
  Ripple,
  type RippleDirectiveValue,
  type RippleInstance,
  type RippleProps,
} from '@cedar-design/ui-react'
```

```ts
export type RippleInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                     | Default / condition                   | Affected styles    |
| ---------------------------- | ------------------------------------- | ------------------ |
| `--c-ripple-color`           | `currentColor`                        | `background-color` |
| `--c-ripple-cubic-bezier`    | `cubic-bezier(0.68, 0.01, 0.62, 0.6)` | `transition`       |
| `--c-ripple-expand-duration` | `200ms`                               | `transition`       |
| `--c-ripple-fade-duration`   | `140ms`                               | `transition`       |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-ripple-color: currentColor;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
