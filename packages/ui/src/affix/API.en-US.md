## Affix API

Import `Affix`, `AffixProps`, `AffixInstance`, and `AffixTarget` from `@cedar-design/ui-react/affix`, and its stylesheet from `@cedar-design/ui-react/affix/style`.

### Affix Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `offsetTop` | `number \| string` | `0` | Distance from the top edge of the scroll container before pinning activates. `offsetBottom` takes precedence when both are set. JavaScript mode supports numbers, `px`, `rem`, and viewport units. |
| `offsetBottom` | `number \| string` | - | Distance from the bottom edge of the scroll container before pinning activates; takes precedence over `offsetTop`. JavaScript mode supports numbers, `px`, `rem`, and viewport units. |
| `target` | `AffixTarget` (`string \| HTMLElement \| Window`) | - | Measurement and scroll target; accepts a selector, `HTMLElement`, or `Window`. |
| `targetContainer` | `AffixTarget` (`string \| HTMLElement \| Window`) | - | Optional additional scroll listener container; accepts a selector, `HTMLElement`, or `Window`. |
| `zIndex` | `number \| string` | `10` | Layer order (`z-index`) applied while pinned. |
| `disabled` | `boolean` | `false` | Disables pinning when `true`. |
| `cssMode` | `boolean` | `false` | Uses CSS `sticky` positioning instead of JavaScript measurement. CSS sticky follows the browser’s scroll ancestor rules. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered inside the affix container. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(fixed: boolean, offset: number) => void` | Fires when the pinned state or measured offset changes, receiving the new pinned state and measured offset. |

### Instance Methods

Access instance methods through `ref` (`AffixInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `updatePosition` | `() => Promise<void>` | Rebinds scroll targets and measures the current position after a layout change. Returns a `Promise` that resolves when measurement completes. |
