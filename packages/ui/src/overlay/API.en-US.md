# Overlay API

`Overlay` renders a backdrop and its content. For modal behavior such as initial focus, focus trapping, and accessible dialog naming, use `Dialog` or provide those behaviors in the content.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `-` | Controlled visibility state; manage visibility together with `onOpenChange`. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled visibility state. |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | Mounting target. Accepts a selector or an element, defaulting to the owning document's `body`. Passing `false` places the overlay inline and includes an initially open overlay in server-rendered HTML. |
| `lockScroll` | `boolean` | `true` | Locks scrolling on the mounting container (the owning document's `body` when inline) through the exit transition. |
| `unmountOnClose` | `boolean` | `true` | Unmounts content after closing. Set to `false` to retain the content after closing. |
| `overlayClosable` | `boolean` | `true` | Whether clicking the active backdrop also requests closure. |
| `escToClose` | `boolean` | `true` | Whether an unconsumed `Escape` key for the top layer also requests closure. |
| `zIndex` | `number` | `-` | Overrides the layer's computed stacking level. |
| `dir` | `string` | `-` | Overrides the inherited reading direction. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Supplies content rendered above the backdrop. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Called when visibility requests an update; a dismissal requests `false`. |
| `onClick` | `(event: MouseEvent) => void` | Receives the native `MouseEvent` when a pointer click begins on the active backdrop; also requests closure when `overlayClosable` is `true`. |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | Invoked when an unconsumed `Escape` key reaches the top layer; also requests closure when `escToClose` is `true`. |
| `onOpen` | `() => void` | Called when the enter transition starts. |
| `onOpened` | `() => void` | Called when the enter transition completes. |
| `onClose` | `() => void` | Called when the exit transition starts. |
| `onClosed` | `() => void` | Called when the exit transition completes. |

### Instance Methods

Access `OverlayInstance` via `ref` to call the following method:

| Method | Signature | Description |
| --- | --- | --- |
| `isTopLayer` | `(event?: Event) => boolean` | Checks whether this overlay is the top layer and whether an optional event belongs to it. |
