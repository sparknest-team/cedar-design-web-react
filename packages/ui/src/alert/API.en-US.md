## API

Import `Alert`, `AlertProps`, `AlertInstance`, `AlertStatus`, and `AlertVariant` from `@cedar-design/ui-react/alert`, and its stylesheet from `@cedar-design/ui-react/alert/style`.

### Alert Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `status` | Semantic status color of the alert. | `'info' \| 'success' \| 'warning' \| 'danger' \| 'default'` | `'info'` |
| `variant` | Visual appearance variant. | `'standard' \| 'default' \| 'text' \| 'outline' \| 'tonal'` | `'standard'` |
| `message` | Plain-text alert message. `children` take precedence over `message` when provided. | `string` | - |
| `showIcon` | Shows or hides the status icon. | `boolean` | `true` |
| `closable` | Enables the close control. The close control supports `Enter` and `Space` activation. | `boolean` | `false` |
| `banner` | Enables full-width banner layout. | `boolean` | `false` |
| `center` | Centers the alert layout. | `boolean` | `false` |
| `color` | Custom background color override. | `string` | - |
| `elevation` | Shadow elevation level; `true` applies the default elevation, a number selects a specific level, and `false` disables elevation. | `boolean \| number` | `false` |

### Alert Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Optional alert title content. |
| `children` | `ReactNode` | Custom body content; takes precedence over `message`. |
| `icon` | `ReactNode` | Custom status icon rendered when `showIcon` is `true`. |
| `action` | `ReactNode` | Optional action node rendered beside the body. |
| `closeIcon` | `ReactNode` | Custom icon for the close control when `closable` is `true`. |

### Alert Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClose` | `(event: MouseEvent<HTMLDivElement>) => void` | Runs once when dismissal starts. |
| `onClosed` | `() => void` | Runs after the leave transition finishes and removes the alert. With no motion, dismissal completes immediately. Mount a new `Alert` to show it again. |

### Alert Methods

`ref` (`AlertInstance`, `HTMLDivElement`) points to the alert root `div` element while it is mounted.

## Types

```ts
import {
  Alert,
  type AlertInstance,
  type AlertProps,
  type AlertStatus,
  type AlertVariant,
} from '@cedar-design/ui-react'
```

```ts
export type AlertStatus = "info" | "success" | "warning" | "danger" | "default"
export type AlertVariant = SurfaceVariant
export type AlertInstance = HTMLDivElement
```

## CSS Variables

See `style/token.less`; all variables use the `--c-alert-` prefix. Example override:

```css
:root {
  --c-alert-padding-vertical: 12px;
  --c-alert-padding-horizontal: 20px;
}
```

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                      | Default / condition                                                                                                                 | Affected styles             |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `--c-alert-action-margin-left`                | `var(--c-sys-space-5)`                                                                                                              | `margin-inline-start`       |
| `--c-alert-border-radius`                     | `var(--c-sys-radius-md)`                                                                                                            | `border-radius`             |
| `--c-alert-border-width`                      | `var(--c-sys-border-width)`                                                                                                         | `border`                    |
| `--c-alert-box-shadow`                        | `none`                                                                                                                              | `box-shadow`                |
| `--c-alert-close-duration`                    | `var(--c-sys-motion-duration-slow)`                                                                                                 | `transition`                |
| `--c-alert-close-margin-left`                 | `var(--c-sys-space-4)`                                                                                                              | `margin-inline-start`       |
| `--c-alert-default-danger-background-color`   | `var(--c-sys-color-status-danger)`                                                                                                  | `background-color`          |
| `--c-alert-default-default-background-color`  | `var(--c-sys-color-status-default)`                                                                                                 | `background-color`          |
| `--c-alert-default-default-color`             | `var(--c-sys-color-content-on-default)`                                                                                             | `color`                     |
| `--c-alert-default-info-background-color`     | `var(--c-sys-color-status-info)`                                                                                                    | `background-color`          |
| `--c-alert-default-solid-color`               | `var(--c-sys-color-content-on-action)`                                                                                              | `color`                     |
| `--c-alert-default-success-background-color`  | `var(--c-sys-color-status-success)`                                                                                                 | `background-color`          |
| `--c-alert-default-warning-background-color`  | `var(--c-sys-color-status-warning)`                                                                                                 | `background-color`          |
| `--c-alert-font-size-content`                 | `var(--c-sys-font-size-md)`                                                                                                         | `font-size`                 |
| `--c-alert-font-size-title`                   | `var(--c-sys-font-size-lg)`                                                                                                         | `font-size`, `min-height`   |
| `--c-alert-font-weight-title`                 | `var(--c-sys-font-weight-medium)`                                                                                                   | `font-weight`               |
| `--c-alert-icon-margin-right`                 | `var(--c-sys-space-4)`                                                                                                              | `margin-inline-end`         |
| `--c-alert-icon-size`                         | `16px`                                                                                                                              | `font-size`                 |
| `--c-alert-line-height`                       | `1.5715`                                                                                                                            | `line-height`               |
| `--c-alert-line-height-title`                 | `1.5`                                                                                                                               | `line-height`, `min-height` |
| `--c-alert-outline-danger-border`             | `var(--c-sys-color-status-danger)`                                                                                                  | `border-color`              |
| `--c-alert-outline-danger-content`            | `var(--c-sys-color-content-secondary)`                                                                                              | `color`                     |
| `--c-alert-outline-danger-icon`               | `var(--c-sys-color-status-danger)`                                                                                                  | `color`                     |
| `--c-alert-outline-danger-title`              | `var(--c-sys-color-content-primary)`                                                                                                | `color`                     |
| `--c-alert-outline-default-border`            | `var(--c-sys-color-border-default)`                                                                                                 | `border-color`              |
| `--c-alert-outline-default-content`           | `var(--c-sys-color-content-secondary)`                                                                                              | `color`                     |
| `--c-alert-outline-default-icon`              | `var(--c-sys-color-content-secondary)`                                                                                              | `color`                     |
| `--c-alert-outline-default-title`             | `var(--c-sys-color-content-primary)`                                                                                                | `color`                     |
| `--c-alert-outline-info-border`               | `var(--c-sys-color-status-info)`                                                                                                    | `border-color`              |
| `--c-alert-outline-info-content`              | `var(--c-sys-color-content-secondary)`                                                                                              | `color`                     |
| `--c-alert-outline-info-icon`                 | `var(--c-sys-color-status-info)`                                                                                                    | `color`                     |
| `--c-alert-outline-info-title`                | `var(--c-sys-color-content-primary)`                                                                                                | `color`                     |
| `--c-alert-outline-success-border`            | `var(--c-sys-color-status-success)`                                                                                                 | `border-color`              |
| `--c-alert-outline-success-content`           | `var(--c-sys-color-content-secondary)`                                                                                              | `color`                     |
| `--c-alert-outline-success-icon`              | `var(--c-sys-color-status-success)`                                                                                                 | `color`                     |
| `--c-alert-outline-success-title`             | `var(--c-sys-color-content-primary)`                                                                                                | `color`                     |
| `--c-alert-outline-warning-border`            | `var(--c-sys-color-status-warning)`                                                                                                 | `border-color`              |
| `--c-alert-outline-warning-content`           | `var(--c-sys-color-content-secondary)`                                                                                              | `color`                     |
| `--c-alert-outline-warning-icon`              | `var(--c-sys-color-status-warning)`                                                                                                 | `color`                     |
| `--c-alert-outline-warning-title`             | `var(--c-sys-color-content-primary)`                                                                                                | `color`                     |
| `--c-alert-padding-horizontal`                | `var(--c-sys-space-6)`                                                                                                              | `padding`                   |
| `--c-alert-padding-horizontal-with-title`     | `var(--c-sys-space-6)`                                                                                                              | `padding`                   |
| `--c-alert-padding-vertical`                  | `var(--c-sys-space-4)`                                                                                                              | `padding`                   |
| `--c-alert-padding-vertical-with-title`       | `var(--c-sys-space-6)`                                                                                                              | `padding`                   |
| `--c-alert-standard-danger-background-color`  | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-standard-background-mix), var(--c-sys-color-surface-default))`      | `background-color`          |
| `--c-alert-standard-danger-border`            | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-standard-border-mix), var(--c-sys-color-surface-default))`  | `border-color`              |
| `--c-alert-standard-danger-content`           | `var(--c-sys-color-content-secondary)`                                                                                              | `color`                     |
| `--c-alert-standard-danger-icon`              | `var(--c-sys-color-status-danger)`                                                                                                  | `color`                     |
| `--c-alert-standard-danger-title`             | `var(--c-sys-color-content-primary)`                                                                                                | `color`                     |
| `--c-alert-standard-default-background-color` | `color-mix(in srgb, var(--c-sys-color-content-primary) 5%, var(--c-sys-color-surface-default))`                                     | `background-color`          |
| `--c-alert-standard-default-border`           | `var(--c-sys-color-border-default)`                                                                                                 | `border-color`              |
| `--c-alert-standard-default-content`          | `var(--c-sys-color-content-secondary)`                                                                                              | `color`                     |
| `--c-alert-standard-default-icon`             | `var(--c-sys-color-content-secondary)`                                                                                              | `color`                     |
| `--c-alert-standard-default-title`            | `var(--c-sys-color-content-primary)`                                                                                                | `color`                     |
| `--c-alert-standard-info-background-color`    | `color-mix(in srgb, var(--c-sys-color-status-info) var(--c-sys-recipe-standard-background-mix), var(--c-sys-color-surface-default))`        | `background-color`          |
| `--c-alert-standard-info-border`              | `color-mix(in srgb, var(--c-sys-color-status-info) var(--c-sys-recipe-standard-border-mix), var(--c-sys-color-surface-default))`    | `border-color`              |
| `--c-alert-standard-info-content`             | `var(--c-sys-color-content-secondary)`                                                                                              | `color`                     |
| `--c-alert-standard-info-icon`                | `var(--c-sys-color-status-info)`                                                                                                    | `color`                     |
| `--c-alert-standard-info-title`               | `var(--c-sys-color-content-primary)`                                                                                                | `color`                     |
| `--c-alert-standard-success-background-color` | `color-mix(in srgb, var(--c-sys-color-status-success) var(--c-sys-recipe-standard-background-mix), var(--c-sys-color-surface-default))`     | `background-color`          |
| `--c-alert-standard-success-border`           | `color-mix(in srgb, var(--c-sys-color-status-success) var(--c-sys-recipe-standard-border-mix), var(--c-sys-color-surface-default))` | `border-color`              |
| `--c-alert-standard-success-content`          | `var(--c-sys-color-content-secondary)`                                                                                              | `color`                     |
| `--c-alert-standard-success-icon`             | `var(--c-sys-color-status-success)`                                                                                                 | `color`                     |
| `--c-alert-standard-success-title`            | `var(--c-sys-color-content-primary)`                                                                                                | `color`                     |
| `--c-alert-standard-warning-background-color` | `color-mix(in srgb, var(--c-sys-color-status-warning) var(--c-sys-recipe-standard-background-mix), var(--c-sys-color-surface-default))`     | `background-color`          |
| `--c-alert-standard-warning-border`           | `color-mix(in srgb, var(--c-sys-color-status-warning) var(--c-sys-recipe-standard-border-mix), var(--c-sys-color-surface-default))` | `border-color`              |
| `--c-alert-standard-warning-content`          | `var(--c-sys-color-content-secondary)`                                                                                              | `color`                     |
| `--c-alert-standard-warning-icon`             | `var(--c-sys-color-status-warning)`                                                                                                 | `color`                     |
| `--c-alert-standard-warning-title`            | `var(--c-sys-color-content-primary)`                                                                                                | `color`                     |
| `--c-alert-title-margin-bottom`               | `var(--c-sys-space-2)`                                                                                                              | `margin-top`                |
| `--c-alert-tonal-danger-background-color`     | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-tonal-mix), transparent)`                                   | `background-color`          |
| `--c-alert-tonal-danger-content`              | `var(--c-sys-color-content-secondary)`                                                                                              | `color`                     |
| `--c-alert-tonal-danger-icon`                 | `var(--c-sys-color-status-danger)`                                                                                                  | `color`                     |
| `--c-alert-tonal-danger-title`                | `var(--c-sys-color-content-primary)`                                                                                                | `color`                     |
| `--c-alert-tonal-default-background-color`    | `color-mix(in srgb, var(--c-sys-color-content-primary) var(--c-sys-recipe-tonal-neutral-default), transparent)`                     | `background-color`          |
| `--c-alert-tonal-default-content`             | `var(--c-sys-color-content-secondary)`                                                                                              | `color`                     |
| `--c-alert-tonal-default-icon`                | `var(--c-sys-color-content-secondary)`                                                                                              | `color`                     |
| `--c-alert-tonal-default-title`               | `var(--c-sys-color-content-primary)`                                                                                                | `color`                     |
| `--c-alert-tonal-info-background-color`       | `color-mix(in srgb, var(--c-sys-color-status-info) var(--c-sys-recipe-tonal-mix), transparent)`                                     | `background-color`          |
| `--c-alert-tonal-info-content`                | `var(--c-sys-color-content-secondary)`                                                                                              | `color`                     |
| `--c-alert-tonal-info-icon`                   | `var(--c-sys-color-status-info)`                                                                                                    | `color`                     |
| `--c-alert-tonal-info-title`                  | `var(--c-sys-color-content-primary)`                                                                                                | `color`                     |
| `--c-alert-tonal-success-background-color`    | `color-mix(in srgb, var(--c-sys-color-status-success) var(--c-sys-recipe-tonal-mix), transparent)`                                  | `background-color`          |
| `--c-alert-tonal-success-content`             | `var(--c-sys-color-content-secondary)`                                                                                              | `color`                     |
| `--c-alert-tonal-success-icon`                | `var(--c-sys-color-status-success)`                                                                                                 | `color`                     |
| `--c-alert-tonal-success-title`               | `var(--c-sys-color-content-primary)`                                                                                                | `color`                     |
| `--c-alert-tonal-warning-background-color`    | `color-mix(in srgb, var(--c-sys-color-status-warning) var(--c-sys-recipe-tonal-mix), transparent)`                                  | `background-color`          |
| `--c-alert-tonal-warning-content`             | `var(--c-sys-color-content-secondary)`                                                                                              | `color`                     |
| `--c-alert-tonal-warning-icon`                | `var(--c-sys-color-status-warning)`                                                                                                 | `color`                     |
| `--c-alert-tonal-warning-title`               | `var(--c-sys-color-content-primary)`                                                                                                | `color`                     |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-alert-border-radius: var(--c-sys-radius-md);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Motion

Built-in motion follows `prefers-reduced-motion: reduce`. Reduced motion does not prevent loading-state or close-event updates.
