## API

Import `Badge`, `BadgeProps`, and `BadgeInstance` from `@cedar-design/ui-react/badge`, and its stylesheet from `@cedar-design/ui-react/badge/style`.

### Badge Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `content` | Number or text shown inside the badge; omitting `content` renders a dot indicator by default. | `string \| number` | - |
| `dot` | Forces dot presentation even when `content` is supplied (an omitted `content` also renders a dot). | `boolean` | `false` |
| `max` | Numeric cap; numeric `content` values above `max` display `{max}+`, and `0` removes the cap. | `number` | `99` |
| `show` | Shows or hides the badge indicator. | `boolean` | `true` |
| `showZero` | Displays a numeric `0` count when `true`. | `boolean` | `false` |
| `description` | Plain-text host content used when `children` is omitted. | `string` | - |
| `mode` | Floating or inline badge layout; standalone badges with no host always use the inline layout. | `'floating' \| 'inline'` | `'floating'` |
| `position` | Corner or side placement for floating badges. | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left' \| 'left' \| 'right'` | `'top-right'` |
| `inlinePosition` | Logical start or end placement for inline badges. | `'start' \| 'end'` | `'end'` |
| `offsetX` | Horizontal pixel offset for floating badges. | `number` | `0` |
| `offsetY` | Vertical pixel offset for the badge indicator. | `number` | `0` |
| `size` | Badge indicator size. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `status` | Semantic status color. | `'default' \| 'primary' \| 'secondary' \| 'info' \| 'success' \| 'warning' \| 'danger' \| 'accent'` | `'danger'` |
| `variant` | Visual appearance variant. | `'default' \| 'outline' \| 'tonal'` | `'default'` |
| `color` | Custom indicator background color (border/text color for `outline`; translucent soft fill/text color for `tonal`). | `string` | - |
| `textColor` | Custom indicator text color. | `string` | - |

### Badge Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `badgeContent` | `ReactNode` | Custom indicator node replacing the default dot or value pill. |
| `children` | `ReactNode` | Host content wrapped by the badge; takes precedence over `description`. Without `children` or `description`, the badge renders standalone inline. |

### Badge Methods

`ref` (`BadgeInstance`, `HTMLSpanElement`) points to the root `span` element.

## Types

```ts
import {
  Badge,
  type BadgeInlinePosition,
  type BadgeInstance,
  type BadgeMode,
  type BadgePosition,
  type BadgeProps,
  type BadgeVariant,
} from '@cedar-design/ui-react'
```

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en/themes/#themeprovider-props).

Filled badge colors follow Button: primary, info, success, warning, danger and secondary use `content-on-dark`; default uses black fill with `content-on-dark` in light mode and light neutral fill with `content-on-bright` in dark mode; tertiary uses `content-on-dark` in light mode and `content-primary` in dark mode. Default notification badges use red backgrounds and white text.

Colored outline text and borders follow Button, using the matching `content-brand`, `content-info`, `content-success`, `content-warning` and `content-danger` semantic roles; secondary and tertiary outlines use `content-secondary` for readability. `variant-outline-bg-color` works for every status and defaults to transparent. The `color` prop overrides outline text and border; `text-color` overrides text further. Both preserve control through the background variable. Recheck contrast after customizing foreground or background.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                                    | Default / condition                                                                                                                                                                 | Affected styles                  |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| `--c-badge-background-color`                                | `var(--c-danger-7)`                                                                                                                                                                 | `background-color`               |
| `--c-badge-border-color`                                    | `var(--c-sys-color-surface-default)`                                                                                                                                                | `background-color`, `box-shadow` |
| `--c-badge-description-size-lg-font-size`                   | `var(--c-sys-font-size-lg)`                                                                                                                                                         | `font-size`                      |
| `--c-badge-description-size-md-font-size`                   | `var(--c-sys-font-size-md)`                                                                                                                                                         | `font-size`                      |
| `--c-badge-description-size-sm-font-size`                   | `var(--c-sys-font-size-xs)`                                                                                                                                                         | `font-size`                      |
| `--c-badge-description-size-xl-font-size`                   | `var(--c-sys-font-size-xl)`                                                                                                                                                         | `font-size`                      |
| `--c-badge-description-size-xs-font-size`                   | `var(--c-sys-font-size-xs)`                                                                                                                                                         | `font-size`                      |
| `--c-badge-description-text-color`                          | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                          |
| `--c-badge-font-weight`                                     | `var(--c-sys-font-weight-medium)`                                                                                                                                                   | `font-weight`                    |
| `--c-badge-offset`                                          | `2px`                                                                                                                                                                               | `bottom`, `left`, `right`, `top` |
| `--c-badge-ring-width`                                      | `2px`                                                                                                                                                                               | `box-shadow`, `line-height`      |
| `--c-badge-size-lg-border-radius`                           | `28px`                                                                                                                                                                              | `border-radius`                  |
| `--c-badge-size-lg-dot-height`                              | `7px`                                                                                                                                                                               | `height`                         |
| `--c-badge-size-lg-dot-width`                               | `7px`                                                                                                                                                                               | `width`                          |
| `--c-badge-size-lg-font-size`                               | `var(--c-sys-font-size-md)`                                                                                                                                                         | `font-size`                      |
| `--c-badge-size-lg-height`                                  | `28px`                                                                                                                                                                              | `line-height`, `min-width`       |
| `--c-badge-size-lg-padding`                                 | `0 var(--c-sys-space-4)`                                                                                                                                                            | `padding`                        |
| `--c-badge-size-lg-scale`                                   | `1`                                                                                                                                                                                 | `transform`                      |
| `--c-badge-size-lg-space`                                   | `var(--c-sys-space-3)`                                                                                                                                                              | `margin-inline`                  |
| `--c-badge-size-md-border-radius`                           | `24px`                                                                                                                                                                              | `border-radius`                  |
| `--c-badge-size-md-dot-height`                              | `6px`                                                                                                                                                                               | `height`                         |
| `--c-badge-size-md-dot-width`                               | `6px`                                                                                                                                                                               | `width`                          |
| `--c-badge-size-md-font-size`                               | `var(--c-sys-font-size-xs)`                                                                                                                                                         | `font-size`                      |
| `--c-badge-size-md-height`                                  | `24px`                                                                                                                                                                              | `line-height`, `min-width`       |
| `--c-badge-size-md-padding`                                 | `0 var(--c-sys-space-4)`                                                                                                                                                            | `padding`                        |
| `--c-badge-size-md-scale`                                   | `1`                                                                                                                                                                                 | `transform`                      |
| `--c-badge-size-md-space`                                   | `var(--c-sys-space-3)`                                                                                                                                                              | `margin-inline`                  |
| `--c-badge-size-sm-border-radius`                           | `20px`                                                                                                                                                                              | `border-radius`                  |
| `--c-badge-size-sm-dot-height`                              | `5px`                                                                                                                                                                               | `height`                         |
| `--c-badge-size-sm-dot-width`                               | `5px`                                                                                                                                                                               | `width`                          |
| `--c-badge-size-sm-font-size`                               | `var(--c-sys-font-size-xs)`                                                                                                                                                         | `font-size`                      |
| `--c-badge-size-sm-height`                                  | `20px`                                                                                                                                                                              | `line-height`, `min-width`       |
| `--c-badge-size-sm-padding`                                 | `0 var(--c-sys-space-3)`                                                                                                                                                            | `padding`                        |
| `--c-badge-size-sm-scale`                                   | `0.8333`                                                                                                                                                                            | `transform`                      |
| `--c-badge-size-sm-space`                                   | `var(--c-sys-space-1)`                                                                                                                                                              | `margin-inline`                  |
| `--c-badge-size-xl-border-radius`                           | `32px`                                                                                                                                                                              | `border-radius`                  |
| `--c-badge-size-xl-dot-height`                              | `8px`                                                                                                                                                                               | `height`                         |
| `--c-badge-size-xl-dot-width`                               | `8px`                                                                                                                                                                               | `width`                          |
| `--c-badge-size-xl-font-size`                               | `var(--c-sys-font-size-lg)`                                                                                                                                                         | `font-size`                      |
| `--c-badge-size-xl-height`                                  | `32px`                                                                                                                                                                              | `line-height`, `min-width`       |
| `--c-badge-size-xl-padding`                                 | `0 10px`                                                                                                                                                                            | `padding`                        |
| `--c-badge-size-xl-scale`                                   | `1`                                                                                                                                                                                 | `transform`                      |
| `--c-badge-size-xl-space`                                   | `var(--c-sys-space-4)`                                                                                                                                                              | `margin-inline`                  |
| `--c-badge-size-xs-border-radius`                           | `20px`                                                                                                                                                                              | `border-radius`                  |
| `--c-badge-size-xs-dot-height`                              | `4px`                                                                                                                                                                               | `height`                         |
| `--c-badge-size-xs-dot-width`                               | `4px`                                                                                                                                                                               | `width`                          |
| `--c-badge-size-xs-font-size`                               | `var(--c-sys-font-size-xs)`                                                                                                                                                         | `font-size`                      |
| `--c-badge-size-xs-height`                                  | `20px`                                                                                                                                                                              | `line-height`, `min-width`       |
| `--c-badge-size-xs-padding`                                 | `0 var(--c-sys-space-3)`                                                                                                                                                            | `padding`                        |
| `--c-badge-size-xs-scale`                                   | `0.6667`                                                                                                                                                                            | `transform`                      |
| `--c-badge-size-xs-space`                                   | `0px`                                                                                                                                                                               | `margin-inline`                  |
| `--c-badge-status-danger-background-color`                  | `var(--c-sys-color-status-danger)`                                                                                                                                                  | `background-color`               |
| `--c-badge-status-danger-text-color`                        | `var(--c-sys-color-content-on-danger)`                                                                                                                                              | `color`                          |
| `--c-badge-status-default-background-color`                 | `var(--c-sys-color-status-default)`                                                                                                                                                 | `background-color`               |
| `--c-badge-status-default-text-color`                       | `var(--c-sys-color-content-on-default)`                                                                                                                                             | `color`                          |
| `--c-badge-status-info-background-color`                    | `var(--c-sys-color-status-info)`                                                                                                                                                    | `background-color`               |
| `--c-badge-status-info-text-color`                          | `var(--c-sys-color-content-on-info)`                                                                                                                                                | `color`                          |
| `--c-badge-status-primary-background-color`                 | `var(--c-sys-color-action-primary)`                                                                                                                                                 | `background-color`               |
| `--c-badge-status-primary-text-color`                       | `var(--c-sys-color-content-on-action)`                                                                                                                                              | `color`                          |
| `--c-badge-status-secondary-background-color`               | `var(--c-sys-color-status-secondary)`                                                                                                                                               | `background-color`               |
| `--c-badge-status-secondary-text-color`                     | `var(--c-sys-color-content-on-secondary)`                                                                                                                                           | `color`                          |
| `--c-badge-status-success-background-color`                 | `var(--c-sys-color-status-success)`                                                                                                                                                 | `background-color`               |
| `--c-badge-status-success-text-color`                       | `var(--c-sys-color-content-on-success)`                                                                                                                                             | `color`                          |
| `--c-badge-status-tertiary-background-color`                | `var(--c-sys-color-status-tertiary)`                                                                                                                                                | `background-color`               |
| `--c-badge-status-tertiary-text-color`                      | `var(--c-sys-color-content-on-tertiary)`                                                                                                                                            | `color`                          |
| `--c-badge-status-warning-background-color`                 | `var(--c-sys-color-status-warning)`                                                                                                                                                 | `background-color`               |
| `--c-badge-status-warning-text-color`                       | `var(--c-sys-color-content-on-warning)`                                                                                                                                             | `color`                          |
| `--c-badge-text-color`                                      | `var(--c-sys-color-content-on-action)`                                                                                                                                              | `color`                          |
| `--c-badge-variant-outline-background-color`                | `transparent`                                                                                                                                                                       | `background-color`               |
| `--c-badge-variant-outline-status-danger-text-color`        | `var(--c-sys-color-content-danger)`                                                                                                                                                 | `border`, `color`                |
| `--c-badge-variant-outline-status-default-text-color`       | `var(--c-sys-color-content-primary)`                                                                                                                                                | `border`, `color`                |
| `--c-badge-variant-outline-status-info-text-color`          | `var(--c-sys-color-content-info)`                                                                                                                                                   | `border`, `color`                |
| `--c-badge-variant-outline-status-primary-text-color`       | `var(--c-sys-color-content-brand)`                                                                                                                                                  | `border`, `color`                |
| `--c-badge-variant-outline-status-secondary-text-color`     | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `border`, `color`                |
| `--c-badge-variant-outline-status-success-text-color`       | `var(--c-sys-color-content-success)`                                                                                                                                                | `border`, `color`                |
| `--c-badge-variant-outline-status-tertiary-text-color`      | `var(--c-sys-color-content-tertiary)`                                                                                                                                               | `border`, `color`                |
| `--c-badge-variant-outline-status-warning-text-color`       | `var(--c-sys-color-content-warning)`                                                                                                                                                | `border`, `color`                |
| `--c-badge-variant-outline-text-color`                      | `var(--c-sys-color-content-danger)`                                                                                                                                                 | `border`, `color`                |
| `--c-badge-variant-tonal-background-color`                  | `color-mix(in srgb, var(--c-sys-color-content-danger) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-content-danger) 18%, transparent)` (`:root[cedar-theme='dark']`)  | `background-color`               |
| `--c-badge-variant-tonal-status-danger-background-color`    | `color-mix(in srgb, var(--c-sys-color-content-danger) var(--c-sys-recipe-tonal-mix), transparent)`                                                                                  | `background-color`               |
| `--c-badge-variant-tonal-status-danger-text-color`          | `var(--c-sys-color-content-danger)`                                                                                                                                                 | `color`                          |
| `--c-badge-variant-tonal-status-default-background-color`   | `color-mix(in srgb, var(--c-sys-color-content-primary) 8%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-content-on-dark) 12%, transparent)` (`:root[cedar-theme='dark']`) | `background-color`               |
| `--c-badge-variant-tonal-status-default-text-color`         | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                          |
| `--c-badge-variant-tonal-status-info-background-color`      | `color-mix(in srgb, var(--c-sys-color-content-info) var(--c-sys-recipe-tonal-mix), transparent)`                                                                                    | `background-color`               |
| `--c-badge-variant-tonal-status-info-text-color`            | `var(--c-sys-color-content-info)`                                                                                                                                                   | `color`                          |
| `--c-badge-variant-tonal-status-primary-background-color`   | `color-mix(in srgb, var(--c-sys-color-content-brand) var(--c-sys-recipe-tonal-mix), transparent)`                                                                                   | `background-color`               |
| `--c-badge-variant-tonal-status-primary-text-color`         | `var(--c-sys-color-content-brand)`                                                                                                                                                  | `color`                          |
| `--c-badge-variant-tonal-status-secondary-background-color` | `color-mix(in srgb, var(--c-sys-color-content-secondary) var(--c-sys-recipe-tonal-neutral-secondary), transparent)`                                                                 | `background-color`               |
| `--c-badge-variant-tonal-status-secondary-text-color`       | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                          |
| `--c-badge-variant-tonal-status-success-background-color`   | `color-mix(in srgb, var(--c-sys-color-content-success) var(--c-sys-recipe-tonal-mix), transparent)`                                                                                 | `background-color`               |
| `--c-badge-variant-tonal-status-success-text-color`         | `var(--c-sys-color-content-success)`                                                                                                                                                | `color`                          |
| `--c-badge-variant-tonal-status-tertiary-background-color`  | `color-mix(in srgb, var(--c-sys-color-content-tertiary) var(--c-sys-recipe-tonal-neutral-tertiary), transparent)`                                                                   | `background-color`               |
| `--c-badge-variant-tonal-status-tertiary-text-color`        | `var(--c-sys-color-content-tertiary)`                                                                                                                                               | `color`                          |
| `--c-badge-variant-tonal-status-warning-background-color`   | `color-mix(in srgb, var(--c-sys-color-content-warning) var(--c-sys-recipe-tonal-mix), transparent)`                                                                                 | `background-color`               |
| `--c-badge-variant-tonal-status-warning-text-color`         | `var(--c-sys-color-content-warning)`                                                                                                                                                | `color`                          |
| `--c-badge-variant-tonal-text-color`                        | `var(--c-sys-color-content-danger)`                                                                                                                                                 | `color`                          |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-badge-background-color: var(--c-danger-7);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
