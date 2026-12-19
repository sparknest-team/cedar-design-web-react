## Anchor API

Import `Anchor`, `AnchorLink`, and the types `AnchorProps`, `AnchorLinkProps`, `AnchorBoundaryPosition`, `AnchorInstance`, and `AnchorLinkInstance` from `@cedar-design/ui-react` or `@cedar-design/ui-react/anchor`. For on-demand styles, import `@cedar-design/ui-react/anchor/style`.

### Anchor Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `scrollContainer` | `HTMLElement \| Window \| string` | owner `Window` | Element, `Window`, or selector in the anchor's document. Passing an element bounds component-managed scrolling to that container and its descendants. |
| `boundary` | `AnchorBoundaryPosition \| number` (`'start' \| 'end' \| 'center' \| 'nearest' \| number`) | `'start'` | Target alignment. Passing a finite pixel number uses start alignment and adjusts the outermost managed scroll offset. |
| `showLine` | `boolean` | `true` | Shows the guide line and moving active indicator. |
| `showBackground` | `boolean` | `true` | Shows the background behind the active link, working independently of `showLine`. |
| `changeHash` | `boolean` | `true` | Allows native fragment navigation when `true`. Set to `false` for component-managed scrolling without changing the address bar. |
| `role` | `AriaRole` | - | Native ARIA role on the root element; pass `role="navigation"` when the block represents navigation. |
| `aria-label` | `string` | - | Accessible name on the root element when used as a navigation landmark. |
| `className` | `string` | - | Additional class name on the root element. |
| `style` | `CSSProperties` | - | Inline style on the root element. |

### Anchor Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Anchor items (`AnchorLink` or `Anchor.Link`). |

### Anchor Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onSelect` | `(href: string \| undefined, previous: string) => void` | Reports a link click along with the `href` (which can be `undefined`) and the active fragment before selection. |
| `onChange` | `(href: string) => void` | Reports a new active fragment after it is rendered. `href` retains its configured form. |

### Anchor Ref

`ref` (`AnchorInstance`, `HTMLDivElement`) exposes the root `div` element.

### AnchorLink Props

`Anchor.Link` and `AnchorLink` expose the same anchor list-item component. The active link automatically receives `aria-current="location"`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | - | Destination URL. Fragment links can target raw or percent-encoded IDs and participate in current-location tracking; other URLs use native navigation. |

### AnchorLink Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Link label content; `children` take precedence when supplied. |
| `children` | `ReactNode` | Custom link content; takes precedence over `title`. |
| `sublist` | `ReactNode` | Nested anchor items; the component wraps them in a list container automatically. |

### AnchorLink Ref

`ref` (`AnchorLinkInstance`, `HTMLLIElement`) exposes the native list-item `li` element.

### CSS Variables

| Variable | Default / Description |
| --- | --- |
| `--c-anchor-line-width` | Guide line width; defaults to `2px`. |
| `--c-anchor-line-slider-height` | Initial active indicator height; defaults to `12px`. |
| `--c-anchor-line-background-color` | Guide line color. |
| `--c-anchor-line-active-background-color` | Active indicator color. |
| `--c-anchor-color-title` | Text color for idle links. |
| `--c-anchor-color-title-hover` | Text color for hovered links. |
| `--c-anchor-color-title-active` | Text color for active links. |
| `--c-anchor-title-hover-background-color` | Link hover and active background color. |
| `--c-anchor-border-radius-title-hover` | Link background corner radius. |
| `--c-anchor-font-size-title` | Link font size. |
| `--c-anchor-font-weight-title-hover` | Link hover font weight. |
| `--c-anchor-font-weight-title-active` | Link active font weight. |
| `--c-anchor-title-padding-horizontal` | Horizontal link padding. |
| `--c-anchor-title-padding-vertical` | Vertical link padding. |
| `--c-anchor-title-margin-bottom` | Bottom margin on each link item. |
| `--c-anchor-sub-item--inset` | Nested sub-item indentation offset. |
