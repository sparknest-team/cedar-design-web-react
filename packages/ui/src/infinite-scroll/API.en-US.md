## InfiniteScroll API

Import `InfiniteScroll`, `InfiniteScrollProps`, `InfiniteScrollInstance`, and `InfiniteScrollStatus` from `@cedar-design/ui-react/infinite-scroll`, and its stylesheet from `@cedar-design/ui-react/infinite-scroll/style`.

### InfiniteScroll Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `'idle' \| 'loading' \| 'error' \| 'finished'` | `'idle'` | Current loading lifecycle state; set the next status once a request settles. |
| `target` | `string \| HTMLElement` | - | Selects the scroll container by element or CSS selector; across React renders, the listener follows whichever element the selector currently matches. Defaults to window/document scrolling. |
| `bottomOffset` | `number \| string` | `0` | Bottom threshold distance (in pixels or CSS length) at which loading triggers. |
| `immediate` | `boolean` | `true` | Evaluates the initial scroll position immediately upon binding. |
| `disabled` | `boolean` | `false` | Pauses automatic loading and retry actions when `true`. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Scrollable list content. |
| `loading` | `ReactNode` | Custom footer rendered while `status` is `'loading'`. |
| `finished` | `ReactNode` | Custom footer rendered when `status` is `'finished'`. |
| `error` | `ReactNode \| ((retry: () => void) => ReactNode)` | Custom footer rendered when `status` is `'error'`; a render function receives the `retry` action. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onStatusChange` | `(value: InfiniteScrollStatus) => void` | Reports `'loading'` first when a load or retry starts. Synchronously disabling or unmounting the component inside this callback cancels the request. |
| `onLoad` | `() => void` | Fetches the next page when the bottom threshold is reached from `'idle'`. |
| `onRetry` | `() => void` | Repeats a failed request when retrying from `'error'`. |

### Instance Methods

Access imperative controls via `ref` (`InfiniteScrollInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `check` | `() => void` | Evaluates the current scroll position on demand. |
| `retry` | `() => void` | Initiates a retry when in the `'error'` state. |
