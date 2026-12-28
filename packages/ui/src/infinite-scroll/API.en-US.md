## API

Import `InfiniteScroll`, `InfiniteScrollProps`, `InfiniteScrollInstance`, and `InfiniteScrollStatus` from `@cedar-design/ui-react/infinite-scroll`, and its stylesheet from `@cedar-design/ui-react/infinite-scroll/style`.

### InfiniteScroll Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `status` | Current loading lifecycle state; set the next status once a request settles. | `'idle' \| 'loading' \| 'error' \| 'finished'` | `'idle'` |
| `target` | Selects the scroll container by element or CSS selector; across React renders, the listener follows whichever element the selector currently matches. Defaults to window/document scrolling. | `string \| HTMLElement` | - |
| `bottomOffset` | Bottom threshold distance (in pixels or CSS length) at which loading triggers. | `number \| string` | `0` |
| `immediate` | Evaluates the initial scroll position immediately upon binding. | `boolean` | `true` |
| `disabled` | Pauses automatic loading and retry actions when `true`. | `boolean` | `false` |

### InfiniteScroll Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Scrollable list content. |
| `loading` | `ReactNode` | Custom footer rendered while `status` is `'loading'`. |
| `finished` | `ReactNode` | Custom footer rendered when `status` is `'finished'`. |
| `error` | `ReactNode \| ((retry: () => void) => ReactNode)` | Custom footer rendered when `status` is `'error'`; a render function receives the `retry` action. |

### InfiniteScroll Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onStatusChange` | `(value: InfiniteScrollStatus) => void` | Reports `'loading'` first when a load or retry starts. Synchronously disabling or unmounting the component inside this callback cancels the request. |
| `onLoad` | `() => void` | Fetches the next page when the bottom threshold is reached from `'idle'`. |
| `onRetry` | `() => void` | Repeats a failed request when retrying from `'error'`. |

### InfiniteScroll Methods

Access imperative controls via `ref` (`InfiniteScrollInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `check` | `() => void` | Evaluates the current scroll position on demand. |
| `retry` | `() => void` | Initiates a retry when in the `'error'` state. |

## Types

```ts
import {
  InfiniteScroll,
  type InfiniteScrollExpose,
  type InfiniteScrollInstance,
  type InfiniteScrollProps,
  type InfiniteScrollStatus,
} from '@cedar-design/ui-react'
```

```ts
export type InfiniteScrollStatus = "idle" | "loading" | "error" | "finished"
export type InfiniteScrollInstance = InfiniteScrollExpose
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                | Default / condition                 | Affected styles |
| --------------------------------------- | ----------------------------------- | --------------- |
| `--c-infinite-scroll-error-color`       | `var(--c-sys-color-content-danger)` | `color`         |
| `--c-infinite-scroll-loading-gap`       | `8px`                               | `gap`           |
| `--c-infinite-scroll-status-color`      | `var(--c-sys-color-content-tertiary)`             | `color`         |
| `--c-infinite-scroll-status-font-size`  | `var(--c-font-size-md)`             | `font-size`     |
| `--c-infinite-scroll-status-min-height` | `50px`                              | `min-height`    |
| `--c-infinite-scroll-status-padding`    | `12px 0`                            | `padding`       |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-infinite-scroll-error-color: var(--c-sys-color-content-danger);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
