## Scrollbar API

Import `Scrollbar`, `ScrollbarProps`, and `ScrollbarInstance` from `@cedar-design/ui-react` or `@cedar-design/ui-react/scrollbar`. Import `@cedar-design/ui-react/scrollbar/style` when loading styles on demand.

### Props

Standard `HTMLDivElement` attributes (such as `id`, `dir`, `className`, `style`, `role`, `tabIndex`, and `aria-label`) apply directly to the native scrollable viewport. For keyboard scrolling, make the viewport focusable and provide an accessible name.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `'embed' \| 'track'` | `'embed'` | `'embed'` aligns rails with the viewport edges; `'track'` reserves space for visible axes outside the viewport |
| `outerClass` | `OuterClass` | `-` | Frame classes; accepts a string, a boolean class object, or arrays of these values |
| `outerStyle` | `ScrollbarOuterStyle` | `undefined` | Frame styles; accepts a style object, CSS declaration string, nested style arrays, or conditional `false` |
| `hide` | `boolean` | `false` | Hides both custom scrollbar rails while keeping native content scrolling available |
| `disableHorizontal` | `boolean` | `false` | Hides the horizontal custom rail while keeping native horizontal scrolling available |
| `disableVertical` | `boolean` | `false` | Hides the vertical custom rail while keeping native vertical scrolling available |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content inside the scrollable viewport; its dimensions and DOM changes are observed automatically |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onScroll` | `(event: Event) => void` | Receives the original native `Event` from the viewport. Returning a Promise does not delay scrolling |

### Instance Methods

`ref` (`ScrollbarInstance`) exposes the following members and commands. Horizontal commands use the browser's native coordinate system (in Chromium RTL, horizontal offsets can be negative). A saved instance can issue commands after its retained viewport becomes visible again, while calls made when detached do not change scroll position.

| Method | Signature | Description |
| --- | --- | --- |
| `containerRef` | `readonly HTMLDivElement \| null` | The current native viewport element, or `null` when detached |
| `scrollTo` | `(options?: number \| ScrollToOptions, y?: number) => void` | Forwards two native coordinates `(x, y)` (an omitted coordinate defaults to `0` if either is provided), or forwards native `ScrollToOptions` (`left`, `top`, `behavior`) |
| `scrollTop` | `(top: number) => void` | Sets the vertical scroll offset, including `0`; the horizontal axis is left to the browser |
| `scrollLeft` | `(left: number) => void` | Sets the horizontal scroll offset, including `0`; the vertical axis is left to the browser |

### CSS Variables

| Variable | Default | Description |
| --- | --- | --- |
| `--c-scrollbar-track-size` | `15px` | Width of the vertical rail and height of the horizontal rail |
| `--c-scrollbar-track-background-color` | `-` | Background color of the outer track presentation |
| `--c-scrollbar-track-border-color` | `-` | Track border color |
| `--c-scrollbar-track-border-size` | `1px` | Track border thickness |
| `--c-scrollbar-thumb-bar-size` | `9px` | Thumb bar thickness |
| `--c-scrollbar-thumb-bar-border-radius` | `6px` | Thumb bar border radius |
| `--c-scrollbar-thumb-bar-background-color` | `-` | Thumb color in its idle state |
| `--c-scrollbar-thumb-bar-background-color-hover` | `-` | Thumb color on hover or during dragging |
