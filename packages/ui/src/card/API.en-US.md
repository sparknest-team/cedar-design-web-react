## Card API

Import `Card`, `CardProps`, and `CardInstance` from `@cedar-design/ui-react/card`, and its stylesheet from `@cedar-design/ui-react/card/style`. `Card` renders a `div`; the props below supplement native root attributes.

### Card Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'outline' \| 'tonal' \| 'default'` | `'outline'` | Visual card appearance variant. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | Content density size; when omitted, Cedar uses `'sm'` if the configured global size is `'xs'` or `'sm'`, and `'md'` otherwise. |
| `direction` | `'column' \| 'row' \| 'row-reverse'` | `'column'` | Layout direction of cover and body. |
| `footerAlign` | `'start' \| 'center' \| 'end'` | `'end'` | Footer alignment relative to reading direction. |
| `hoverable` | `boolean` | `false` | Enables hover visual feedback. |
| `ripple` | `boolean` | `false` | Enables pointer ripple feedback. |
| `elevation` | `boolean \| number` | `false` | In the `'default'` variant, accepts levels `0–24`, and `true` selects level `1`. |
| `headingLevel` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | - | Renders `title` as a native heading (`h1`–`h6`); uses a `span` when omitted. |
| `titleStyle` | `CSSProperties` | - | Custom inline style applied to the title element. |
| `topDivider` | `boolean` | `false` | Displays a divider below the header area. |
| `bottomDivider` | `boolean` | `false` | Displays a divider above the footer area. |
| `imageSrc` | `string` | - | Cover image source URL; custom `cover` content takes precedence. |
| `imageAlt` | `string` | - | Alternative text for `imageSrc`; supply descriptive text for informative images or `""` for decorative images. |
| `imageFit` | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` | Object-fit mode for the cover image. |
| `imageWidth` | `string \| number` | - | Width of the cover image. |
| `imageHeight` | `string \| number` | - | Height of the cover image. |
| `floating` | `boolean` | `false` | Controls floating expansion in `'column'` layout. Closing requests `false` via `onFloatingChange`; keep controlling state in sync. After a connected `Card` moves to a same-origin `iframe`, `Escape` inside the panel works immediately. |
| `floatingDuration` | `number` | `250` | Floating expansion and collapse transition duration in milliseconds. |
| `aria-label` | `string` | - | Accessible name for the expanded floating panel (a plain-text `title` can also name the panel when there is no custom `header`). |
| `aria-labelledby` | `string` | - | Element ID reference naming the expanded panel when using a custom visible heading. |
| `ariaLabel` | `string` | - | CamelCase alias for the expanded panel's `aria-label`. |
| `ariaLabelledby` | `string` | - | CamelCase alias for the expanded panel's `aria-labelledby`. |
| `closeButtonAriaLabel` | `string` | - | Accessible label for the default close button on the expanded panel. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Heading title content; plain text also names the floating panel when no custom `header` or explicit ARIA label is given. |
| `subtitle` | `ReactNode` | Subtitle content in the heading area. |
| `description` | `ReactNode` | Supporting description in the heading area. |
| `titleAction` | `ReactNode` | Action node rendered in the heading area. |
| `header` | `ReactNode` | Replaces the built-in heading area (`title`, `subtitle`, `description`, `titleAction`). |
| `children` | `ReactNode` | Main card body content. |
| `footer` | `ReactNode` | Card footer content. |
| `cover` | `ReactNode` | Custom cover node; takes precedence over `imageSrc`. |
| `floatingContent` | `ReactNode` | Additional content revealed while the card is expanded (`floating={true}`). |
| `closeButton` | `ReactNode \| ((close: () => void) => ReactNode)` | Replaces the floating close control; a render function receives the `close` action. A retained `close` action calls the latest handler and stays inactive while the `Card` is hidden by `Activity` or unmounted. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onFloatingChange` | `(value: boolean) => void` | Fires when the floating panel requests a state change (such as `false` on close button click or `Escape`). |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Receives React mouse events for clicks inside the card's DOM. A button rendered via a portal into an outside container keeps its own click handler. |

### Ref

`ref` (`CardInstance`, `HTMLDivElement`) points to the root `div` element.
