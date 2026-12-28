## API

Import `Loading`, `LoadingOverlay`, and their types from `@cedar-design/ui-react/loading`, and the stylesheet from `@cedar-design/ui-react/loading/style`.

### Loading Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `type` | Built-in spinner animation style. | `'circle' \| 'wave' \| 'cube' \| 'rect' \| 'disappear'` | `'circle'` |
| `size` | Indicator size accepting `'xs'`–`'xl'` presets or pixel numbers. | `ComponentSize \| number`<br>`ComponentSize: 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `radius` | Custom radius for the circular indicator (`type="circle"`). | `string \| number` | - |
| `color` | Custom color applied to the indicator and tip label. | `string` | - |
| `hideIcon` | Hides the graphic so `tip` can be displayed alone. | `boolean` | `false` |
| `loading` | When `children` are present, toggles the overlay and `aria-busy` state while keeping `children` mounted; without `children`, `Loading` renders the standalone indicator directly. | `boolean` | `false` |

### Loading Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content wrapped by the loading overlay; omit for a standalone status indicator (`role="status"`). |
| `tip` | `ReactNode` | Loading label or React node shown alongside the indicator. |
| `icon` | `ReactNode` | Custom indicator node overriding the built-in graphic (falls back to `ConfigProvider` `loading` when omitted). |

### Loading Methods

`ref` (`LoadingInstance`, `HTMLDivElement`) points to the root `div` element.

### LoadingOverlay Props

`LoadingOverlay` portals a loading mask onto an existing DOM element or across the viewport.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `host` | Target host element to cover; marks `host` with `aria-busy="true"` while active and restores its previous `aria-busy` attribute when released. | `HTMLElement \| null` (required) | - |
| `loading` | Toggles whether the overlay is active and mounted. | `boolean` | `false` |
| `fullscreen` | Mounts a viewport-wide overlay on the host document `body` and locks document scrolling while active. | `boolean` | `false` |
| `background` | Custom overlay background color (`--c-loading-overlay-background-color`). | `string` | - |
| `type` | Spinner graphic type. | `'circle' \| 'wave' \| 'cube' \| 'rect' \| 'disappear'` | `'circle'` |
| `size` | Spinner size. | `ComponentSize \| number`<br>`ComponentSize: 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `radius` | Circular indicator radius. | `string \| number` | - |
| `color` | Custom indicator and tip color. | `string` | - |
| `hideIcon` | Hides the spinner graphic. | `boolean` | `false` |

### LoadingOverlay Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `tip` | `ReactNode` | Loading label content displayed inside the overlay. |

## Types

```ts
import {
  Loading,
  LoadingOverlay,
  type LoadingElement,
  type LoadingInstance,
  type LoadingOptions,
  type LoadingOverlayProps,
  type LoadingProps,
  type LoadingSize,
  type LoadingType,
} from '@cedar-design/ui-react'
```

```ts
export type LoadingElement = NonNullable<LoadingOverlayProps["host"]>
export type LoadingType = "circle" | "wave" | "cube" | "rect" | "disappear"
export type LoadingSize = ComponentSize | number
export type LoadingInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                               | Default / condition                                            | Affected styles             |
| -------------------------------------- | -------------------------------------------------------------- | --------------------------- |
| `--c-loading-color`                    | `var(--c-primary-6)`                                           | `background-color`, `color` |
| `--c-loading-directive-z-index`        | `2000`                                                         | `z-index`                   |
| `--c-loading-indicator-size`           | `20px`                                                         | `font-size`                 |
| `--c-loading-opacity`                  | `0.38`                                                         | `opacity`                   |
| `--c-loading-overlay-background-color` | `color-mix(in srgb, var(--c-sys-color-surface-default) 62%, transparent)` | `background`                |
| `--c-loading-tip-color`                | `var(--c-sys-color-content-brand)`                             | `color`                     |
| `--c-loading-tip-font-weight`          | `var(--c-sys-font-weight-medium)`                              | `font-weight`               |
| `--c-loading-tip-margin`               | `var(--c-sys-space-3) 0 0`                                     | `margin`                    |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-loading-color: var(--c-primary-6);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
