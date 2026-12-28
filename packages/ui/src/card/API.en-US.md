## API

Import `Card`, `CardProps`, and `CardInstance` from `@cedar-design/ui-react/card`, and its stylesheet from `@cedar-design/ui-react/card/style`. `Card` renders a `div`; the props below supplement native root attributes.

### Card Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `variant` | Visual card appearance variant. | `'outline' \| 'tonal' \| 'default'` | `'outline'` |
| `size` | Content density size; when omitted, Cedar uses `'sm'` if the configured global size is `'xs'` or `'sm'`, and `'md'` otherwise. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `direction` | Layout direction of cover and body. | `'column' \| 'row' \| 'row-reverse'` | `'column'` |
| `footerAlign` | Footer alignment relative to reading direction. | `'start' \| 'center' \| 'end'` | `'end'` |
| `hoverable` | Enables hover visual feedback. | `boolean` | `false` |
| `ripple` | Enables pointer ripple feedback. | `boolean` | `false` |
| `elevation` | In the `'default'` variant, accepts levels `0–24`, and `true` selects level `1`. | `boolean \| number` | `false` |
| `headingLevel` | Renders `title` as a native heading (`h1`–`h6`); uses a `span` when omitted. | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | - |
| `titleStyle` | Custom inline style applied to the title element. | `CSSProperties` | - |
| `topDivider` | Displays a divider below the header area. | `boolean` | `false` |
| `bottomDivider` | Displays a divider above the footer area. | `boolean` | `false` |
| `flush` | Removes body padding while preserving header and footer insets so full-bleed lists, tables, or custom rows span edge-to-edge. | `boolean` | `false` |
| `imageSrc` | Cover image source URL; custom `cover` content takes precedence. | `string` | - |
| `imageAlt` | Alternative text for `imageSrc`; supply descriptive text for informative images or `""` for decorative images. | `string` | - |
| `imageFit` | Object-fit mode for the cover image. | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` |
| `imageWidth` | Width of the cover image. | `string \| number` | - |
| `imageHeight` | Height of the cover image. | `string \| number` | - |
| `floating` | Controls floating expansion in `'column'` layout. Closing requests `false` via `onFloatingChange`; keep controlling state in sync. After a connected `Card` moves to a same-origin `iframe`, `Escape` inside the panel works immediately. | `boolean` | `false` |
| `floatingDuration` | Floating expansion and collapse transition duration in milliseconds. | `number` | `250` |
| `aria-label` | Accessible name for the expanded floating panel (a plain-text `title` can also name the panel when there is no custom `header`). | `string` | - |
| `aria-labelledby` | Element ID reference naming the expanded panel when using a custom visible heading. | `string` | - |
| `ariaLabel` | CamelCase alias for the expanded panel's `aria-label`. | `string` | - |
| `ariaLabelledby` | CamelCase alias for the expanded panel's `aria-labelledby`. | `string` | - |
| `closeButtonAriaLabel` | Accessible label for the default close button on the expanded panel. | `string` | - |

### Card Slots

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

### Card Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onFloatingChange` | `(value: boolean) => void` | Fires when the floating panel requests a state change (such as `false` on close button click or `Escape`). |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Receives React mouse events for clicks inside the card's DOM. A button rendered via a portal into an outside container keeps its own click handler. |

### Card Methods

`ref` (`CardInstance`, `HTMLDivElement`) points to the root `div` element.

## Types

```ts
import {
  Card,
  type CardDirection,
  type CardFit,
  type CardFooterAlign,
  type CardHeadingLevel,
  type CardInstance,
  type CardProps,
  type CardSize,
  type CardVariant,
} from '@cedar-design/ui-react'
```

```ts
export type CardVariant = (typeof cardVariants)[number]
export type CardSize = ComponentSize
export type CardHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6
export type CardDirection = (typeof cardDirections)[number]
export type CardFooterAlign = "start" | "center" | "end"
export type CardFit = "fill" | "contain" | "cover" | "none" | "scale-down"
export type CardInstance = HTMLDivElement
```

## CSS Variables

Regular/filled backgrounds and borders use `surface-default`, `surface-muted` and `border-default`. Titles, body and secondary text use `content-primary`, `content-tertiary` and `content-secondary`. Expanded floating buttons use `content-primary`; text and icons on dark close buttons use `content-on-dark`.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                 | Default / condition                      | Affected styles                          |
| ---------------------------------------- | ---------------------------------------- | ---------------------------------------- |
| `--c-card-animation-duration`            | `var(--c-sys-motion-duration-slow)`      | `transition`                             |
| `--c-card-animation-easing`              | `var(--c-sys-motion-easing-standard)`    | `transition-timing-function`             |
| `--c-card-background-color`              | `var(--c-sys-color-surface-default)`     | `background`                             |
| `--c-card-border-color`                  | `var(--c-sys-surface-card-border-color)` | `border`                                 |
| `--c-card-border-radius`                 | `var(--c-sys-surface-card-border-radius)`       | `border-radius`                          |
| `--c-card-border-width`                  | `var(--c-sys-surface-card-border-width)` | `border`                                 |
| `--c-card-box-shadow`                    | `var(--c-sys-surface-card-shadow)`       | `box-shadow`                             |
| `--c-card-close-button-background-color` | `#212121`                                | `background-color`                       |
| `--c-card-close-button-border-radius`    | `50%`                                    | `border-radius`                          |
| `--c-card-close-button-icon-size`        | `24px`                                   | `font-size`                              |
| `--c-card-close-button-size`             | `56px`                                   | `height`, `width`                        |
| `--c-card-close-button-text-color`       | `var(--c-sys-color-content-on-dark)`     | `color`                                  |
| `--c-card-content-color`                 | `var(--c-sys-color-content-tertiary)`    | `color`                                  |
| `--c-card-content-font-size`             | `15px`                                   | `font-size`                              |
| `--c-card-content-margin`                | `16px 0 0 0`                             | `margin`                                 |
| `--c-card-content-padding`               | `0 16px`                                 | `padding`                                |
| `--c-card-content-row-margin`            | `16px 0 0 0`                             | `margin`                                 |
| `--c-card-description-color`             | `var(--c-sys-color-content-secondary)`   | `color`                                  |
| `--c-card-description-font-size`         | `15px`                                   | `font-size`                              |
| `--c-card-description-margin`            | `6px 0 0 0`                              | `margin`                                 |
| `--c-card-description-padding`           | `0 16px`                                 | `padding`                                |
| `--c-card-filled-background-color`       | `var(--c-sys-color-surface-muted)`       | `background-color`                       |
| `--c-card-floating-buttons-bottom`       | `16px`                                   | `bottom`                                 |
| `--c-card-floating-buttons-color`        | `var(--c-sys-color-content-primary)`     | `color`                                  |
| `--c-card-floating-buttons-right`        | `16px`                                   | `inset-inline-end`                       |
| `--c-card-footer-bottom`                 | `9px`                                    | `bottom`                                 |
| `--c-card-footer-margin`                 | `16px 0 0 0`                             | `margin`                                 |
| `--c-card-footer-padding`                | `0 16px`                                 | `padding`                                |
| `--c-card-footer-right`                  | `13px`                                   | `inset-inline-end`, `inset-inline-start` |
| `--c-card-heading-size-step`             | `1px`                                    | `font-size`                              |
| `--c-card-hover-shadow`                  | `var(--c-sys-shadow-sm)`                 | `box-shadow`                             |
| `--c-card-image-height`                  | `200px`                                  | `height`                                 |
| `--c-card-image-width`                   | `100%`                                   | `width`                                  |
| `--c-card-line-height`                   | `22px`                                   | `line-height`                            |
| `--c-card-outline-color`                 | `var(--c-card-border-color)`             | `border`                                 |
| `--c-card-padding`                       | `0 0 15px 0`                             | `padding`                                |
| `--c-card-row-height`                    | `140px`                                  | `min-height`                             |
| `--c-card-row-image-width`               | `140px`                                  | `width`                                  |
| `--c-card-row-line-height`               | `1.5`                                    | `line-height`                            |
| `--c-card-size-lg-section-margin`        | `20px 0 0`                               | `margin`                                 |
| `--c-card-size-lg-section-padding`       | `0 20px`                                 | `padding`                                |
| `--c-card-size-lg-title-font-size`       | `20px`                                   | `font-size`                              |
| `--c-card-size-sm-section-margin`        | `12px 0 0`                               | `margin`                                 |
| `--c-card-size-sm-section-padding`       | `0 12px`                                 | `padding`                                |
| `--c-card-size-sm-title-font-size`       | `20px`                                   | `font-size`                              |
| `--c-card-size-xl-section-margin`        | `24px 0 0`                               | `margin`                                 |
| `--c-card-size-xl-section-padding`       | `0 24px`                                 | `padding`                                |
| `--c-card-size-xl-title-font-size`       | `20px`                                   | `font-size`                              |
| `--c-card-size-xs-section-margin`        | `8px 0 0`                                | `margin`                                 |
| `--c-card-size-xs-section-padding`       | `0 8px`                                  | `padding`                                |
| `--c-card-size-xs-title-font-size`       | `20px`                                   | `font-size`                              |
| `--c-card-subtitle-color`                | `var(--c-sys-color-content-secondary)`   | `color`                                  |
| `--c-card-subtitle-font-size`            | `15px`                                   | `font-size`                              |
| `--c-card-subtitle-margin`               | `10px 0 0 0`                             | `margin`                                 |
| `--c-card-subtitle-padding`              | `0 16px`                                 | `padding`                                |
| `--c-card-subtitle-row-margin`           | `-8px 0 0 0`                             | `margin`                                 |
| `--c-card-title-color`                   | `var(--c-sys-color-content-primary)`     | `color`                                  |
| `--c-card-title-font-size`               | `20px`                                   | `font-size`                              |
| `--c-card-title-margin`                  | `16px 0 0 0`                             | `margin`                                 |
| `--c-card-title-padding`                 | `0 16px`                                 | `padding`                                |
| `--c-card-title-row-margin`              | `16px 0 12px`                            | `margin`                                 |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-card-background-color: var(--c-sys-color-surface-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Sizing and motion

Use `--c-card-content-row-margin` for horizontal content spacing. `--c-card-animation-duration` defaults to `var(--c-sys-motion-duration-slow)` and `--c-card-animation-easing` to `var(--c-sys-motion-easing-standard)`. Reduced motion disables Card transitions.
