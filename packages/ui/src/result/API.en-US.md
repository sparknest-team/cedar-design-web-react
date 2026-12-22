## API

Import `Result`, `ResultProps`, `ResultStatus`, and `ResultInstance` from `@cedar-design/ui-react/result`. The stylesheet is `@cedar-design/ui-react/result/style`.

### Result Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `status` | Result status controlling the built-in graphic and semantic styling | `'info' \| 'success' \| 'warning' \| 'danger' \| 'question' \| 'empty' \| '403' \| '404' \| '500'` | `'info'` |
| `imageSize` | Built-in graphic size; numeric values (or integer strings) are normalized to pixels (`px`) and passed to an `icon` renderer | `number \| string` | `-` |
| `animation` | Enables animation on built-in graphics | `boolean` | `true` |

### Result Slots

Built-in graphics are decorative (`aria-hidden="true"`). When a custom `icon` is supplied, the container is not hidden from assistive technologies and the application supplies any accessible name.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Primary result title |
| `subtitle` | `ReactNode` | Secondary description content |
| `icon` | `ReactNode \| ((props: { size?: string }) => ReactNode)` | Custom icon node or renderer receiving the normalized `{ size }` |
| `extra` | `ReactNode` | Action area content |
| `children` | `ReactNode` | Body content area |

### Result Methods

`ref` (`ResultInstance`) points to the root `HTMLDivElement`.

## Types

```ts
import {
  Result,
  type ResultInstance,
  type ResultProps,
  type ResultStatus,
} from '@cedar-design/ui-react'
```

```ts
export type ResultStatus = (typeof resultStatuses)[number]
export type ResultInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                           | Default / condition                                                         | Affected styles             |
| ---------------------------------- | --------------------------------------------------------------------------- | --------------------------- |
| `--c-result-background-color`      | `var(--c-sys-color-surface-default)`                                        | `background-color`          |
| `--c-result-border-radius`         | `var(--c-sys-radius-md)`                                                    | `border-radius`             |
| `--c-result-content-margin`        | `var(--c-sys-space-7) 0 0`                                                  | `margin`                    |
| `--c-result-danger-border-color`   | `color-mix(in srgb, var(--c-sys-color-status-danger) 30%, transparent)`     | `border-color`              |
| `--c-result-danger-color`          | `var(--c-sys-color-content-danger)`                                         | `fill`                      |
| `--c-result-empty-border-color`    | `color-mix(in srgb, var(--c-sys-color-content-tertiary) 24%, transparent)`  | `border-color`              |
| `--c-result-empty-color`           | `var(--c-sys-color-content-tertiary)`                                       | `fill`                      |
| `--c-result-extra-margin`          | `var(--c-sys-space-7) 0 0`                                                  | `margin`                    |
| `--c-result-image-size`            | `80px`                                                                      | `border`, `height`, `width` |
| `--c-result-info-border-color`     | `color-mix(in srgb, var(--c-sys-color-status-info) 30%, transparent)`       | `border-color`              |
| `--c-result-info-color`            | `var(--c-sys-color-content-info)`                                           | `fill`                      |
| `--c-result-padding`               | `var(--c-spacing-10)`                                                       | `padding`                   |
| `--c-result-question-border-color` | `color-mix(in srgb, var(--c-sys-color-content-secondary) 24%, transparent)` | `border-color`              |
| `--c-result-question-color`        | `var(--c-sys-color-content-secondary)`                                      | `fill`                      |
| `--c-result-subtitle-color`        | `var(--c-sys-color-content-secondary)`                                      | `color`                     |
| `--c-result-subtitle-font-size`    | `var(--c-sys-font-size-md)`                                                 | `font-size`                 |
| `--c-result-subtitle-line-height`  | `1.5715`                                                                    | `line-height`               |
| `--c-result-subtitle-margin`       | `var(--c-sys-space-4) 0 0`                                                  | `margin`                    |
| `--c-result-success-border-color`  | `color-mix(in srgb, var(--c-sys-color-status-success) 30%, transparent)`    | `border-color`              |
| `--c-result-success-color`         | `var(--c-sys-color-content-success)`                                        | `fill`                      |
| `--c-result-title-color`           | `var(--c-sys-color-content-primary)`                                        | `color`                     |
| `--c-result-title-font-size`       | `var(--c-font-size-title-1)`                                                | `font-size`                 |
| `--c-result-title-font-weight`     | `var(--c-sys-font-weight-medium)`                                           | `font-weight`               |
| `--c-result-title-margin`          | `var(--c-sys-space-6) 0 0`                                                  | `margin`                    |
| `--c-result-warning-border-color`  | `color-mix(in srgb, var(--c-sys-color-status-warning) 30%, transparent)`    | `border-color`              |
| `--c-result-warning-color`         | `var(--c-sys-color-content-warning)`                                        | `fill`                      |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-result-background-color: var(--c-sys-color-surface-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
