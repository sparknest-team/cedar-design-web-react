## Ripple API

Import `Ripple`, `useRippleRef`, `RippleProps`, `RippleDirectiveValue`, and `RippleInstance` from `@cedar-design/ui-react/ripple`. The stylesheet is `@cedar-design/ui-react/ripple/style`. `Ripple` adds visual feedback to an existing HTML host; use a native interactive element for actions.

### Props

`Context.enableRipple` globally controls whether subsequent waves can start.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string` | `-` | Sets the color of newly created waves; defaults to the `--c-ripple-color` CSS variable |
| `disabled` | `boolean` | `false` | Turns off the visual effect for the host while keeping native clicks and keyboard activation available |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `(ref: (node: HTMLElement \| null) => void) => ReactNode` | Render function that receives the `ref` callback for the host HTML element |

### Hook

| Hook | Signature | Description |
| --- | --- | --- |
| `useRippleRef` | `<T extends HTMLElement = HTMLElement>(options?: RippleDirectiveValue) => (node: T \| null) => void` | Returns a `ref` callback for an HTML element. `options` accepts the same `color` and `disabled` settings as `Ripple` |

### Ref

`Ripple` renders no extra wrapper node and binds directly to the host element via the `children` render prop callback or `useRippleRef`. `RippleInstance` corresponds to `HTMLElement`.

### Style Variables

| Variable | Default |
| --- | --- |
| `--c-ripple-color` | `currentColor` |
| `--c-ripple-cubic-bezier` | `cubic-bezier(0.68, 0.01, 0.62, 0.6)` |
| `--c-ripple-expand-duration` | `200ms` |
| `--c-ripple-fade-duration` | `140ms` |
