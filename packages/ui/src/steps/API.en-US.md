## API

Import `Steps` and `Step` (also available as `Steps.Step`) from `@cedar-design/ui-react/steps` and its stylesheet from `@cedar-design/ui-react/steps/style`.

### Steps Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `modelValue` | Controlled active step index, starting at `1`. | `number` | - |
| `defaultValue` | Initial uncontrolled active step index, starting at `1`. | `number` | `1` |
| `changeable` | Enables interactive step selection. Arrow keys move focus among enabled steps, `Home` and `End` jump to the first and last enabled steps, and `Enter` or `Space` selects the focused step. | `boolean` | `false` |
| `type` | Visual style of the steps bar. `'arrow'` and `'navigation'` always remain horizontal. | `'default' \| 'arrow' \| 'dot' \| 'navigation'` | `'default'` |
| `orientation` | Layout axis (`'arrow'` and `'navigation'` stay horizontal regardless of `'vertical'`). | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `contentPlacement` | Placement of step titles and descriptions relative to the indicator node. | `'right' \| 'bottom'` | `'right'` |
| `size` | Density of the steps bar. | `'sm' \| 'md'` | `'md'` |
| `status` | Status of the current step; preceding and following steps derive `'finish'` and `'wait'` automatically unless overridden on `Steps.Step`. | `'wait' \| 'process' \| 'finish' \| 'error'` | `'process'` |
| `showLine` | Whether to render connector lines between steps. | `boolean` | `true` |

### Steps Slots

Renderer functions receive `StepScope`: `{ index: number; status: StepStatus; active: boolean; disabled: boolean }`.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `finishIcon` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Custom default icon for steps in the `'finish'` state. |
| `errorIcon` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Custom default icon for steps in the `'error'` state. |
| `children` | `ReactNode` | `Steps.Step` (or `Step`) elements (`Fragment` wrappers are flattened automatically). |

### Steps Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(current: number) => void` | Fired when an enabled step is activated, receiving the next 1-based step index. |
| `onChange` | `(current: number, previous: number, event: Event) => void` | Fired after `onValueChange`, receiving the next step index, previous step index, and native `Event`. |

### Steps Methods

`ref` (`StepsInstance`) points to the root `HTMLDivElement` element.

### StepsStep Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `status` | Overrides the derived step status for this individual step. | `'wait' \| 'process' \| 'finish' \| 'error'` | - |
| `disabled` | Disables selection and roving keyboard focus for this step. | `boolean` | `false` |

### StepsStep Slots

Each `Steps.Step` render prop accepts a static `ReactNode` or a renderer function receiving `StepScope` (`{ index: number; status: StepStatus; active: boolean; disabled: boolean }`).

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Step title content, taking precedence over `children`. |
| `description` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Step description content. |
| `icon` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Custom step icon content (not rendered when `Steps` `type` is `'arrow'` or `'dot'`). |
| `node` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Custom indicator node content replacing the default icon container (not rendered when `Steps` `type` is `'arrow'`). |
| `children` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Fallback title content used when `title` is not provided. |

### StepsStep Methods

`ref` (`StepInstance`) points to the step item `HTMLDivElement` element.

## Types

```ts
import {
  Step,
  Steps,
  type StepInstance,
  type StepProps,
  type StepsContentPlacement,
  type StepsInstance,
  type StepsProps,
  type StepsSize,
  type StepStatus,
  type StepsType,
} from '@cedar-design/ui-react'
```

```ts
export type StepsType = "default" | "arrow" | "dot" | "navigation"
export type StepStatus = "wait" | "process" | "finish" | "error"
export type StepsSize = "sm" | "md"
export type StepsContentPlacement = "right" | "bottom"
export type StepsInstance = HTMLDivElement
export type StepInstance = HTMLDivElement
```

## Reading direction and keyboard interaction

`Steps` inherits `dir` from `ConfigProvider` or the nearest DOM `dir="ltr"` / `dir="rtl"` ancestor, including runtime updates. Horizontal steps, connector lines, and directional arrows follow the active reading direction, whereas vertical steps (`orientation="vertical"`) always flow top to bottom. Step numbers, progress statuses, and custom icon content retain their meaning.

When `changeable` is enabled, `ArrowLeft` and `ArrowRight` move focus across enabled steps along the reading direction (`ArrowUp` and `ArrowDown` when vertical); `Home` and `End` jump to the first and last enabled steps while skipping `disabled` items. `Enter` or `Space` activates the focused step (`onValueChange` and `onChange`); moving focus alone or switching reading direction never changes step progress.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                                  | Default / condition                                                                                                                      | Affected styles                                                                                                                     |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `--c-steps-arrow-item-background-color-error`             | `var(--c-sys-color-content-danger)`                                                                                                      | `background-color`, `border-inline-start`                                                                                           |
| `--c-steps-arrow-item-background-color-finish`            | `var(--c-sys-color-state-selected)`                                                                                                      | `background-color`, `border-inline-start`                                                                                           |
| `--c-steps-arrow-item-background-color-process`           | `var(--c-sys-color-action-primary)`                                                                                                      | `background-color`, `border-inline-start`                                                                                           |
| `--c-steps-arrow-item-background-color-wait`              | `var(--c-sys-color-surface-muted)`                                                                                                       | `background-color`, `border-inline-start`                                                                                           |
| `--c-steps-arrow-item-description-color-error`            | `var(--c-sys-color-surface-default)`                                                                                                     | `color`                                                                                                                             |
| `--c-steps-arrow-item-description-color-finish`           | `var(--c-sys-color-content-secondary)`                                                                                                   | `color`                                                                                                                             |
| `--c-steps-arrow-item-description-color-process`          | `var(--c-sys-color-surface-default)`                                                                                                     | `color`                                                                                                                             |
| `--c-steps-arrow-item-description-color-wait`             | `var(--c-sys-color-content-secondary)`                                                                                                   | `color`                                                                                                                             |
| `--c-steps-arrow-item-description-margin-top`             | `0`                                                                                                                                      | `margin-top`                                                                                                                        |
| `--c-steps-arrow-item-gap`                                | `var(--c-sys-space-2)`                                                                                                                   | `margin-inline-end`                                                                                                                 |
| `--c-steps-arrow-item-title-color-error`                  | `var(--c-sys-color-surface-default)`                                                                                                     | `color`                                                                                                                             |
| `--c-steps-arrow-item-title-color-finish`                 | `var(--c-sys-color-content-primary)`                                                                                                     | `color`                                                                                                                             |
| `--c-steps-arrow-item-title-color-process`                | `var(--c-sys-color-surface-default)`                                                                                                     | `color`                                                                                                                             |
| `--c-steps-arrow-item-title-color-wait`                   | `var(--c-sys-color-content-secondary)`                                                                                                   | `color`                                                                                                                             |
| `--c-steps-arrow-item-title-font-weight-active`           | `var(--c-sys-font-weight-medium)`                                                                                                        | `font-weight`                                                                                                                       |
| `--c-steps-arrow-size-md-title-padding-left`              | `var(--c-sys-space-6)`                                                                                                                   | `padding-inline-start`                                                                                                              |
| `--c-steps-arrow-size-sm-title-padding-left`              | `var(--c-sys-space-7)`                                                                                                                   | `padding-inline-start`                                                                                                              |
| `--c-steps-changeable-text-color-hover`                   | `var(--c-sys-color-content-brand)`                                                                                                       | `color`                                                                                                                             |
| `--c-steps-circle-horizontal-item-description-margin-top` | `var(--c-sys-space-1)`                                                                                                                   | `margin-top`                                                                                                                        |
| `--c-steps-circle-item-background-color-error`            | `var(--c-sys-color-content-danger)`                                                                                                      | `background-color`                                                                                                                  |
| `--c-steps-circle-item-background-color-finish`           | `var(--c-sys-color-state-selected)`                                                                                                      | `background-color`                                                                                                                  |
| `--c-steps-circle-item-background-color-process`          | `var(--c-sys-color-action-primary)`                                                                                                      | `background-color`                                                                                                                  |
| `--c-steps-circle-item-background-color-wait`             | `var(--c-sys-color-surface-muted)`                                                                                                       | `background-color`                                                                                                                  |
| `--c-steps-circle-item-border-color-error`                | `transparent`                                                                                                                            | `border`                                                                                                                            |
| `--c-steps-circle-item-border-color-finish`               | `transparent`                                                                                                                            | `border`                                                                                                                            |
| `--c-steps-circle-item-border-color-process`              | `transparent`                                                                                                                            | `border`                                                                                                                            |
| `--c-steps-circle-item-border-color-wait`                 | `transparent`                                                                                                                            | `border`                                                                                                                            |
| `--c-steps-circle-item-description-color-error`           | `var(--c-sys-color-content-secondary)`                                                                                                   | `color`                                                                                                                             |
| `--c-steps-circle-item-description-color-finish`          | `var(--c-sys-color-content-secondary)`                                                                                                   | `color`                                                                                                                             |
| `--c-steps-circle-item-description-color-process`         | `var(--c-sys-color-content-secondary)`                                                                                                   | `color`                                                                                                                             |
| `--c-steps-circle-item-description-color-wait`            | `var(--c-sys-color-content-secondary)`                                                                                                   | `color`                                                                                                                             |
| `--c-steps-circle-item-icon-border-radius`                | `50%`                                                                                                                                    | `border-radius`                                                                                                                     |
| `--c-steps-circle-item-icon-gap`                          | `var(--c-sys-space-5)`                                                                                                                   | `inset-inline-start`, `margin-inline-end`, `padding-inline-end`                                                                     |
| `--c-steps-circle-item-icon-text-color-error`             | `var(--c-sys-color-surface-default)`                                                                                                     | `color`                                                                                                                             |
| `--c-steps-circle-item-icon-text-color-finish`            | `var(--c-sys-color-action-primary)`                                                                                                      | `color`                                                                                                                             |
| `--c-steps-circle-item-icon-text-color-process`           | `var(--c-sys-color-surface-default)`                                                                                                     | `color`                                                                                                                             |
| `--c-steps-circle-item-icon-text-color-wait`              | `var(--c-sys-color-content-secondary)`                                                                                                   | `color`                                                                                                                             |
| `--c-steps-circle-item-tail-color-error`                  | `var(--c-sys-color-content-danger)`                                                                                                      | `background-color`                                                                                                                  |
| `--c-steps-circle-item-tail-color-process`                | `var(--c-sys-color-action-primary)`                                                                                                      | `background-color`                                                                                                                  |
| `--c-steps-circle-item-tail-color-wait`                   | `var(--c-sys-color-border-default)`                                                                                                      | `background-color`                                                                                                                  |
| `--c-steps-circle-item-tail-size`                         | `var(--c-sys-border-width)`                                                                                                              | `height`, `inset-inline-start`, `top`, `width`                                                                                      |
| `--c-steps-circle-item-title-color-error`                 | `var(--c-sys-color-content-primary)`                                                                                                     | `color`                                                                                                                             |
| `--c-steps-circle-item-title-color-finish`                | `var(--c-sys-color-content-primary)`                                                                                                     | `color`                                                                                                                             |
| `--c-steps-circle-item-title-color-process`               | `var(--c-sys-color-content-primary)`                                                                                                     | `color`                                                                                                                             |
| `--c-steps-circle-item-title-color-wait`                  | `var(--c-sys-color-content-secondary)`                                                                                                   | `color`                                                                                                                             |
| `--c-steps-circle-item-title-font-weight-active`          | `var(--c-sys-font-weight-medium)`                                                                                                        | `font-weight`                                                                                                                       |
| `--c-steps-circle-tail-hack-width`                        | `5000px`                                                                                                                                 | `width`                                                                                                                             |
| `--c-steps-circle-vertical-item-description-margin-top`   | `var(--c-sys-space-1)`                                                                                                                   | `margin-top`                                                                                                                        |
| `--c-steps-circle-vertical-tail-padding-extra`            | `var(--c-sys-space-3)`                                                                                                                   | `padding`                                                                                                                           |
| `--c-steps-direction-horizontal-description-width`        | `var(--c-size-35)`                                                                                                                       | `max-width`                                                                                                                         |
| `--c-steps-dot-horizontal-item-description-margin-top`    | `var(--c-sys-space-2)`                                                                                                                   | `margin-top`                                                                                                                        |
| `--c-steps-dot-horizontal-item-title-margin-top`          | `var(--c-sys-space-2)`                                                                                                                   | `margin-top`                                                                                                                        |
| `--c-steps-dot-item-background-color-error`               | `var(--c-sys-color-content-danger)`                                                                                                      | `background-color`                                                                                                                  |
| `--c-steps-dot-item-background-color-finish`              | `var(--c-sys-color-action-primary)`                                                                                                      | `background-color`                                                                                                                  |
| `--c-steps-dot-item-background-color-process`             | `var(--c-sys-color-action-primary)`                                                                                                      | `background-color`                                                                                                                  |
| `--c-steps-dot-item-background-color-wait`                | `var(--c-sys-color-content-secondary)`                                                                                                   | `background-color`                                                                                                                  |
| `--c-steps-dot-item-border-color-error`                   | `var(--c-sys-color-content-danger)`                                                                                                      | `border-color`                                                                                                                      |
| `--c-steps-dot-item-border-color-finish`                  | `var(--c-sys-color-action-primary)`                                                                                                      | `border-color`                                                                                                                      |
| `--c-steps-dot-item-border-color-process`                 | `var(--c-sys-color-action-primary)`                                                                                                      | `border-color`                                                                                                                      |
| `--c-steps-dot-item-border-color-wait`                    | `var(--c-sys-color-content-secondary)`                                                                                                   | `border-color`                                                                                                                      |
| `--c-steps-dot-item-description-color-error`              | `var(--c-sys-color-content-secondary)`                                                                                                   | `color`                                                                                                                             |
| `--c-steps-dot-item-description-color-finish`             | `var(--c-sys-color-content-secondary)`                                                                                                   | `color`                                                                                                                             |
| `--c-steps-dot-item-description-color-process`            | `var(--c-sys-color-content-secondary)`                                                                                                   | `color`                                                                                                                             |
| `--c-steps-dot-item-description-color-wait`               | `var(--c-sys-color-content-secondary)`                                                                                                   | `color`                                                                                                                             |
| `--c-steps-dot-item-icon-border-radius`                   | `50%`                                                                                                                                    | `border-radius`                                                                                                                     |
| `--c-steps-dot-item-icon-gap`                             | `var(--c-sys-space-2)`                                                                                                                   | `inset-inline-start`, `margin-inline-end`, `padding-top`                                                                            |
| `--c-steps-dot-item-icon-margin-left`                     | `calc((var(--c-steps-label-vertical-content-width) - var(--c-steps-dot-item-icon-size)) / 2)`                                            | `inset-inline-start`, `margin-inline-start`                                                                                         |
| `--c-steps-dot-item-icon-size`                            | `var(--c-size-2)`                                                                                                                        | `height`, `inset-inline-start`, `margin-inline-end`, `margin-inline-start`, `margin-top`, `padding-top`, `top`, `width`             |
| `--c-steps-dot-item-icon-size-active`                     | `var(--c-spacing-5)`                                                                                                                     | `height`, `margin-inline-start`, `margin-top`, `width`                                                                              |
| `--c-steps-dot-item-tail-color-error`                     | `var(--c-sys-color-content-danger)`                                                                                                      | `background-color`                                                                                                                  |
| `--c-steps-dot-item-tail-color-process`                   | `var(--c-sys-color-action-primary)`                                                                                                      | `background-color`                                                                                                                  |
| `--c-steps-dot-item-tail-color-wait`                      | `var(--c-sys-color-border-default)`                                                                                                      | `background-color`                                                                                                                  |
| `--c-steps-dot-item-tail-size`                            | `var(--c-sys-border-width)`                                                                                                              | `height`, `top`                                                                                                                     |
| `--c-steps-dot-item-title-color-error`                    | `var(--c-sys-color-content-primary)`                                                                                                     | `color`                                                                                                                             |
| `--c-steps-dot-item-title-color-finish`                   | `var(--c-sys-color-content-primary)`                                                                                                     | `color`                                                                                                                             |
| `--c-steps-dot-item-title-color-process`                  | `var(--c-sys-color-content-primary)`                                                                                                     | `color`                                                                                                                             |
| `--c-steps-dot-item-title-color-wait`                     | `var(--c-sys-color-content-secondary)`                                                                                                   | `color`                                                                                                                             |
| `--c-steps-dot-item-title-font-weight-active`             | `var(--c-sys-font-weight-medium)`                                                                                                        | `font-weight`                                                                                                                       |
| `--c-steps-dot-vertical-item-description-margin-top`      | `var(--c-sys-space-2)`                                                                                                                   | `margin-top`                                                                                                                        |
| `--c-steps-dot-vertical-item-dot-margin-top`              | `var(--c-sys-space-4)`                                                                                                                   | `margin-top`                                                                                                                        |
| `--c-steps-dot-vertical-item-dot-margin-top-active`       | `calc(var(--c-steps-dot-vertical-item-dot-margin-top) - (var(--c-steps-dot-item-icon-size-active) - var(--c-steps-dot-item-icon-size)))` | `margin-top`                                                                                                                        |
| `--c-steps-dot-vertical-item-icon-margin-right`           | `var(--c-sys-space-6)`                                                                                                                   | `margin-inline-end`                                                                                                                 |
| `--c-steps-dot-vertical-tail-padding-bottom`              | `var(--c-sys-space-1)`                                                                                                                   | `padding-bottom`                                                                                                                    |
| `--c-steps-dot-vertical-tail-padding-top-extra`           | `var(--c-sys-space-2)`                                                                                                                   | `padding-top`                                                                                                                       |
| `--c-steps-label-vertical-content-width`                  | `100%`                                                                                                                                   | `inset-inline-start`, `margin-inline-start`                                                                                         |
| `--c-steps-navigation-arrow-color`                        | `var(--c-sys-color-content-secondary)`                                                                                                   | `border`                                                                                                                            |
| `--c-steps-navigation-arrow-line-width`                   | `var(--c-border-width-2)`                                                                                                                | `border`                                                                                                                            |
| `--c-steps-navigation-arrow-right`                        | `30px`                                                                                                                                   | `inset-inline-end`                                                                                                                  |
| `--c-steps-navigation-arrow-size`                         | `var(--c-sys-space-3)`                                                                                                                   | `height`, `width`                                                                                                                   |
| `--c-steps-navigation-arrow-spacing-right`                | `var(--c-spacing-5)`                                                                                                                     | `padding-inline-end`                                                                                                                |
| `--c-steps-navigation-arrow-top`                          | `var(--c-spacing-5)`                                                                                                                     | `top`                                                                                                                               |
| `--c-steps-navigation-content-margin-bottom`              | `var(--c-sys-space-7)`                                                                                                                   | `margin-bottom`                                                                                                                     |
| `--c-steps-navigation-description-padding-right`          | `var(--c-sys-space-7)`                                                                                                                   | `padding-inline-end`                                                                                                                |
| `--c-steps-navigation-ink-background-color`               | `var(--c-sys-color-action-primary)`                                                                                                      | `background-color`                                                                                                                  |
| `--c-steps-navigation-ink-height`                         | `var(--c-border-width-2)`                                                                                                                | `height`                                                                                                                            |
| `--c-steps-navigation-ink-spacing-left`                   | `var(--c-spacing-none)`                                                                                                                  | `inset-inline-start`                                                                                                                |
| `--c-steps-navigation-ink-spacing-right`                  | `30px`                                                                                                                                   | `inset-inline-end`                                                                                                                  |
| `--c-steps-navigation-margin-right`                       | `var(--c-spacing-10)`                                                                                                                    | `margin-inline-end`                                                                                                                 |
| `--c-steps-navigation-padding-left`                       | `var(--c-sys-space-7)`                                                                                                                   | `padding-inline-start`                                                                                                              |
| `--c-steps-node-font-weight`                              | `var(--c-sys-font-weight-medium)`                                                                                                        | `font-weight`                                                                                                                       |
| `--c-steps-size-md`                                       | `var(--c-size-7)`                                                                                                                        | `height`, `inset-inline-start`, `line-height`, `margin-inline-start`, `margin-top`, `padding`, `padding-inline-end`, `top`, `width` |
| `--c-steps-size-md-arrow`                                 | `var(--c-size-18)`                                                                                                                       | `border-bottom`, `border-inline-start`, `border-top`, `height`, `inset-inline-end`, `padding-inline-start`                          |
| `--c-steps-size-md-description-font-size`                 | `var(--c-sys-font-size-xs)`                                                                                                              | `font-size`                                                                                                                         |
| `--c-steps-size-md-icon-font-size`                        | `var(--c-size-4)`                                                                                                                        | `font-size`                                                                                                                         |
| `--c-steps-size-md-item-icon-margin-left`                 | `calc((var(--c-steps-label-vertical-content-width) - var(--c-steps-size-md)) / 2)`                                                       | `inset-inline-start`, `margin-inline-start`                                                                                         |
| `--c-steps-size-md-title-font-size`                       | `var(--c-font-size-title-1)`                                                                                                             | `font-size`                                                                                                                         |
| `--c-steps-size-sm`                                       | `var(--c-size-6)`                                                                                                                        | `height`, `inset-inline-start`, `line-height`, `margin-inline-start`, `padding`, `padding-inline-end`, `top`, `width`               |
| `--c-steps-size-sm-arrow`                                 | `var(--c-size-10)`                                                                                                                       | `border-bottom`, `border-inline-start`, `border-top`, `height`, `inset-inline-end`, `padding-inline-start`                          |
| `--c-steps-size-sm-description-font-size`                 | `var(--c-sys-font-size-xs)`                                                                                                              | `font-size`                                                                                                                         |
| `--c-steps-size-sm-icon-font-size`                        | `var(--c-sys-font-size-md)`                                                                                                              | `font-size`                                                                                                                         |
| `--c-steps-size-sm-item-icon-margin-left`                 | `calc((var(--c-steps-label-vertical-content-width) - var(--c-steps-size-sm)) / 2)`                                                       | `inset-inline-start`, `margin-inline-start`                                                                                         |
| `--c-steps-size-sm-title-font-size`                       | `var(--c-sys-font-size-md)`                                                                                                              | `font-size`                                                                                                                         |
| `--c-steps-transition-duration-1`                         | `var(--c-sys-motion-duration-fast)`                                                                                                      | `transition`                                                                                                                        |
| `--c-steps-transition-timing-function-linear`             | `var(--c-transition-timing-function-linear)`                                                                                             | `transition`                                                                                                                        |
| `--c-steps-vertical-item-min-height`                      | `90px`                                                                                                                                   | `min-height`                                                                                                                        |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-steps-arrow-item-description-color-error: var(--c-sys-color-surface-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
