## API

Import `Affix`, `AffixProps`, `AffixInstance`, and `AffixTarget` from `@cedar-design/ui-react/affix`, and its stylesheet from `@cedar-design/ui-react/affix/style`.

### Affix Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `offsetTop` | Distance from the top edge of the scroll container before pinning activates. `offsetBottom` takes precedence when both are set. JavaScript mode supports numbers, `px`, `rem`, and viewport units. | `number \| string` | `0` |
| `offsetBottom` | Distance from the bottom edge of the scroll container before pinning activates; takes precedence over `offsetTop`. JavaScript mode supports numbers, `px`, `rem`, and viewport units. | `number \| string` | - |
| `target` | Measurement and scroll target; accepts a selector, `HTMLElement`, or `Window`. | `AffixTarget` (`string \| HTMLElement \| Window`) | - |
| `targetContainer` | Optional additional scroll listener container; accepts a selector, `HTMLElement`, or `Window`. | `AffixTarget` (`string \| HTMLElement \| Window`) | - |
| `zIndex` | Layer order (`z-index`) applied while pinned. | `number \| string` | `10` |
| `disabled` | Disables pinning when `true`. | `boolean` | `false` |
| `cssMode` | Uses CSS `sticky` positioning instead of JavaScript measurement. CSS sticky follows the browser’s scroll ancestor rules. | `boolean` | `false` |

### Affix Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered inside the affix container. |

### Affix Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(fixed: boolean, offset: number) => void` | Fires when the pinned state or measured offset changes, receiving the new pinned state and measured offset. |

### Affix Methods

Access instance methods through `ref` (`AffixInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `updatePosition` | `() => Promise<void>` | Rebinds scroll targets and measures the current position after a layout change. Returns a `Promise` that resolves when measurement completes. |

## Types

```ts
import {
  Affix,
  type AffixInstance,
  type AffixProps,
  type AffixTarget,
} from '@cedar-design/ui-react'
```

```ts
export type AffixTarget = string | HTMLElement | Window
```

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
