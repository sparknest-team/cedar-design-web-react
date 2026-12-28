## API

Import `Anchor`, `AnchorLink`, and the types `AnchorProps`, `AnchorLinkProps`, `AnchorBoundaryPosition`, `AnchorInstance`, and `AnchorLinkInstance` from `@cedar-design/ui-react` or `@cedar-design/ui-react/anchor`. For on-demand styles, import `@cedar-design/ui-react/anchor/style`.

### Anchor Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `scrollContainer` | Element, `Window`, or selector in the anchor's document. Passing an element bounds component-managed scrolling to that container and its descendants. | `HTMLElement \| Window \| string` | owner `Window` |
| `boundary` | Target alignment. Passing a finite pixel number uses start alignment and adjusts the outermost managed scroll offset. | `AnchorBoundaryPosition \| number` (`'start' \| 'end' \| 'center' \| 'nearest' \| number`) | `'start'` |
| `showLine` | Shows the guide line and moving active indicator. | `boolean` | `true` |
| `showBackground` | Shows the background behind the active link, working independently of `showLine`. | `boolean` | `true` |
| `changeHash` | Allows native fragment navigation when `true`. Set to `false` for component-managed scrolling without changing the address bar. | `boolean` | `true` |
| `role` | Native ARIA role on the root element; pass `role="navigation"` when the block represents navigation. | `AriaRole` | - |
| `aria-label` | Accessible name on the root element when used as a navigation landmark. | `string` | - |
| `className` | Additional class name on the root element. | `string` | - |
| `style` | Inline style on the root element. | `CSSProperties` | - |

### Anchor Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Anchor items (`AnchorLink` or `Anchor.Link`). |

### Anchor Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onSelect` | `(href: string \| undefined, previous: string) => void` | Reports a link click along with the `href` (which can be `undefined`) and the active fragment before selection. |
| `onChange` | `(href: string) => void` | Reports a new active fragment after it is rendered. `href` retains its configured form. |

### Anchor Methods

`ref` (`AnchorInstance`, `HTMLDivElement`) exposes the root `div` element.

### AnchorLink Props

`Anchor.Link` and `AnchorLink` expose the same anchor list-item component. The active link automatically receives `aria-current="location"`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `href` | Destination URL. Fragment links can target raw or percent-encoded IDs and participate in current-location tracking; other URLs use native navigation. | `string` | - |

### AnchorLink Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Link label content; `children` take precedence when supplied. |
| `children` | `ReactNode` | Custom link content; takes precedence over `title`. |
| `sublist` | `ReactNode` | Nested anchor items; the component wraps them in a list container automatically. |

### AnchorLink Methods

`ref` (`AnchorLinkInstance`, `HTMLLIElement`) exposes the native list-item `li` element.

## Types

```ts
import {
  AnchorLink,
  Anchor,
  type AnchorBoundaryPosition,
  type AnchorInstance,
  type AnchorLinkInstance,
  type AnchorLinkProps,
  type AnchorProps,
} from '@cedar-design/ui-react'
```

```ts
export type AnchorBoundaryPosition = "start" | "end" | "center" | "nearest"
export type AnchorInstance = HTMLDivElement
export type AnchorLinkInstance = HTMLLIElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                  | Default / condition                 | Affected styles               |
| ----------------------------------------- | ----------------------------------- | ----------------------------- |
| `--c-anchor-border-radius-title-hover`    | `var(--c-sys-radius-sm)`            | `border-radius`               |
| `--c-anchor-line-background-color`        | `var(--c-sys-color-fill-default)`             | `background-color`            |
| `--c-anchor-line-background-color-active` | `var(--c-primary-6)`                | `background-color`            |
| `--c-anchor-title-background-color-hover` | `var(--c-sys-color-fill-subtle)`             | `background-color`            |
| `--c-anchor-title-text-color`                  | `var(--c-sys-color-content-secondary)`             | `color`                       |
| `--c-anchor-title-text-color-active`           | `var(--c-sys-color-action-primary)` | `color`                       |
| `--c-anchor-title-text-color-hover`            | `var(--c-primary-5)`                | `color`                       |
| `--c-anchor-font-size-title`              | `14px`                              | `font-size`                   |
| `--c-anchor-font-weight-title-active`     | `var(--c-sys-font-weight-medium)`   | `font-weight`                 |
| `--c-anchor-font-weight-title-hover`      | `var(--c-sys-font-weight-medium)`   | `font-weight`                 |
| `--c-anchor-line-slider-height`           | `12px`                              | `height`                      |
| `--c-anchor-line-width`                   | `2px`                               | `inset-inline-start`, `width` |
| `--c-anchor-sub-item-inset`               | `-6px`                              | `margin-inline-start`         |
| `--c-anchor-title-margin-bottom`          | `var(--c-sys-space-1)`              | `margin-bottom`               |
| `--c-anchor-title-padding-horizontal`     | `16px`                              | `padding-inline-start`        |
| `--c-anchor-title-padding-vertical`       | `4px`                               | `padding`                     |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-anchor-border-radius-title-hover: var(--c-sys-radius-sm);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
