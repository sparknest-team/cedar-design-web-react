## API

Import `Link`, `LinkProps`, `LinkInstance`, and `LinkUnderline` from `@cedar-design/ui-react/link`, and its stylesheet from `@cedar-design/ui-react/link/style`.

### Link Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `href` | Destination URL; removed while `disabled` or `loading` until re-enabled. | `string` | - |
| `target` | Browsing context target passed through to the native anchor (suppressed while blocked). | `HTMLAttributeAnchorTarget` | - |
| `rel` | Relationship attribute passed through to the native anchor (suppressed while blocked). | `string` | - |
| `download` | Download attribute passed through to the native anchor. | `boolean \| string` | - |
| `disabled` | Suppresses navigation and `onClick`, removes the link from sequential `Tab` navigation, and removes the active `href` until re-enabled. | `boolean` | `false` |
| `loading` | Renders a spinner, sets `aria-busy`, suppresses navigation and `onClick`, leaves the `Tab` order, and removes the active `href` until loading clears. | `boolean` | `false` |
| `size` | Link text and icon size. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `status` | Semantic status color. | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `hoverable` | Adds a hover background highlight when `true`. | `boolean` | `false` |
| `underline` | Controls whether the underline shows always, on hover, or never. | `'always' \| 'hover' \| 'none'` | `'none'` |

### Link Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Link text or inline content. |
| `icon` | `boolean \| ReactNode` | Pass `true` for the built-in decorative link icon, or pass a custom React node (replaced by the spinner while `loading`). |

### Link Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLAnchorElement>) => void` | Fires when an enabled, non-loading link is activated. |

### Link Methods

`ref` (`LinkInstance`, `HTMLAnchorElement`) points to the native `a` element.

## Types

```ts
import {
  linkUnderlines,
  Link,
  type LinkInstance,
  type LinkProps,
  type LinkSize,
  type LinkUnderline,
} from '@cedar-design/ui-react'
```

```ts
export type LinkUnderline = (typeof linkUnderlines)[number]
export type LinkSize = ComponentSize
export type LinkInstance = HTMLAnchorElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                               | Default / condition                    | Affected styles     |
| -------------------------------------- | -------------------------------------- | ------------------- |
| `--c-link-background-color-active`     | `var(--c-sys-color-fill-default)`                | `background-color`  |
| `--c-link-background-color-hover`      | `var(--c-sys-color-fill-subtle)`                | `background-color`  |
| `--c-link-border-radius`               | `var(--c-sys-radius-sm)`               | `border-radius`     |
| `--c-link-color-focus`                 | `currentColor`                         | Component styling   |
| `--c-link-focus-offset`                | `2px`                                  | Component styling   |
| `--c-link-focus-opacity`               | `0.8`                                  | Component styling   |
| `--c-link-focus-width`                 | `2px`                                  | Component styling   |
| `--c-link-font-size`                   | `var(--c-sys-font-size-md)`            | `font-size`         |
| `--c-link-line-height`                 | `var(--c-line-height)`                 | `line-height`       |
| `--c-link-margin-icon-right`           | `var(--c-sys-space-3)`                 | `margin-inline-end` |
| `--c-link-padding-horizontal`          | `var(--c-sys-space-2)`                 | `padding`           |
| `--c-link-padding-vertical`            | `1px`                                  | `padding`           |
| `--c-link-icon-size`                   | `1em`                                  | `font-size`         |
| `--c-link-size-lg-font-size`           | `var(--c-sys-font-size-lg)`            | `font-size`         |
| `--c-link-size-md-font-size`           | `var(--c-link-font-size)`              | `font-size`         |
| `--c-link-size-sm-font-size`           | `var(--c-sys-font-size-sm)`            | `font-size`         |
| `--c-link-size-xl-font-size`           | `var(--c-sys-font-size-xl)`            | `font-size`         |
| `--c-link-size-xs-font-size`           | `var(--c-sys-font-size-xs)`            | `font-size`         |
| `--c-link-spin-duration`               | `1s`                                   | `animation`         |
| `--c-link-text-color`                  | `var(--c-sys-color-content-brand)`     | `color`             |
| `--c-link-text-color-active`           | `var(--c-link-text-color)`             | `color`             |
| `--c-link-text-color-default`          | `var(--c-sys-color-content-primary)`   | `color`             |
| `--c-link-text-color-disabled`         | `var(--c-sys-color-content-disabled)`  | `color`             |
| `--c-link-text-color-error`            | `var(--c-sys-color-content-danger)`    | `color`             |
| `--c-link-text-color-error-active`     | `var(--c-link-text-color-error)`       | `color`             |
| `--c-link-text-color-error-disabled`   | `var(--c-sys-color-content-disabled)`  | `color`             |
| `--c-link-text-color-error-hover`      | `var(--c-link-text-color-error)`       | `color`             |
| `--c-link-text-color-error-loading`    | `var(--c-sys-color-content-disabled)`  | `color`             |
| `--c-link-text-color-hover`            | `var(--c-link-text-color)`             | `color`             |
| `--c-link-text-color-info`             | `var(--c-sys-color-content-info)`      | `color`             |
| `--c-link-text-color-loading`          | `var(--c-sys-color-content-disabled)`  | `color`             |
| `--c-link-text-color-primary`          | `var(--c-sys-color-content-brand)`     | `color`             |
| `--c-link-text-color-secondary`        | `var(--c-sys-color-content-secondary)` | `color`             |
| `--c-link-text-color-success`          | `var(--c-sys-color-content-success)`   | `color`             |
| `--c-link-text-color-success-active`   | `var(--c-link-text-color-success)`     | `color`             |
| `--c-link-text-color-success-disabled` | `var(--c-sys-color-content-disabled)`  | `color`             |
| `--c-link-text-color-success-hover`    | `var(--c-link-text-color-success)`     | `color`             |
| `--c-link-text-color-success-loading`  | `var(--c-sys-color-content-disabled)`  | `color`             |
| `--c-link-text-color-tertiary`         | `var(--c-sys-color-content-secondary)` | `color`             |
| `--c-link-text-color-warning`          | `var(--c-sys-color-content-warning)`   | `color`             |
| `--c-link-text-color-warning-active`   | `var(--c-link-text-color-warning)`     | `color`             |
| `--c-link-text-color-warning-disabled` | `var(--c-sys-color-content-disabled)`  | `color`             |
| `--c-link-text-color-warning-hover`    | `var(--c-link-text-color-warning)`     | `color`             |
| `--c-link-text-color-warning-loading`  | `var(--c-sys-color-content-disabled)`  | `color`             |
| `--c-link-transition-duration`         | `0.15s`                                | `transition`        |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-link-border-radius: var(--c-sys-radius-sm);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Custom styling

Customize appearance through `--c-link-*` CSS variables. Keyboard focus supports `--c-link-focus-width` (2px), `--c-link-focus-offset` (2px), `--c-link-color-focus` (currentColor) and `--c-link-focus-opacity` (0.8). Reduced motion disables loading rotation and transitions.

Text colors match Button text variants: default uses content-primary; secondary/tertiary use content-secondary; colored statuses use their semantic content colors; disabled/loading use content-disabled. Both brands inherit these in light/dark modes.

Size variables: `--c-link-size-xs-font-size`, `--c-link-size-sm-font-size`, `--c-link-size-md-font-size`, `--c-link-size-lg-font-size`, `--c-link-size-xl-font-size`. Defaults are 12 / 13 / 14 / 16 / 18px. md references `--c-link-font-size`; icons/loading icons use 1em.
