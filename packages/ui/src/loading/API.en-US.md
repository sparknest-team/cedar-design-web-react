## Loading API

Import `Loading`, `LoadingOverlay`, and their types from `@cedar-design/ui-react/loading`, and the stylesheet from `@cedar-design/ui-react/loading/style`.

### Loading Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `'circle' \| 'wave' \| 'cube' \| 'rect' \| 'disappear'` | `'circle'` | Built-in spinner animation style. |
| `size` | `ComponentSize \| number` | `'md'` | Indicator size accepting `'xs'`–`'xl'` presets or pixel numbers. |
| `radius` | `string \| number` | - | Custom radius for the circular indicator (`type="circle"`). |
| `color` | `string` | - | Custom color applied to the indicator and tip label. |
| `hideIcon` | `boolean` | `false` | Hides the graphic so `tip` can be displayed alone. |
| `loading` | `boolean` | `false` | When `children` are present, toggles the overlay and `aria-busy` state while keeping `children` mounted; without `children`, `Loading` renders the standalone indicator directly. |

### Loading Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content wrapped by the loading overlay; omit for a standalone status indicator (`role="status"`). |
| `tip` | `ReactNode` | Loading label or React node shown alongside the indicator. |
| `icon` | `ReactNode` | Custom indicator node overriding the built-in graphic (falls back to `ConfigProvider` `loading` when omitted). |

### Loading Ref

`ref` (`LoadingInstance`, `HTMLDivElement`) points to the root `div` element.

### LoadingOverlay Props

`LoadingOverlay` portals a loading mask onto an existing DOM element or across the viewport.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `host` | `HTMLElement \| null` (required) | - | Target host element to cover; marks `host` with `aria-busy="true"` while active and restores its previous `aria-busy` attribute when released. |
| `loading` | `boolean` | `false` | Toggles whether the overlay is active and mounted. |
| `fullscreen` | `boolean` | `false` | Mounts a viewport-wide overlay on the host document `body` and locks document scrolling while active. |
| `background` | `string` | - | Custom overlay background color (`--c-loading-overlay-background-color`). |
| `type` | `'circle' \| 'wave' \| 'cube' \| 'rect' \| 'disappear'` | `'circle'` | Spinner graphic type. |
| `size` | `ComponentSize \| number` | `'md'` | Spinner size. |
| `radius` | `string \| number` | - | Circular indicator radius. |
| `color` | `string` | - | Custom indicator and tip color. |
| `hideIcon` | `boolean` | `false` | Hides the spinner graphic. |

### LoadingOverlay Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `tip` | `ReactNode` | Loading label content displayed inside the overlay. |
