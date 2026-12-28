## API

Import `Button`, `ButtonGroup`, and their types from `@cedar-design/ui-react/button`. Import `@cedar-design/ui-react/button/style` for styles.

### Button Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `status` | Eight semantic status colors. An omitted status inherits `ButtonGroup` or falls back to `'default'`. | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | - |
| `variant` | Visual appearance variant; inherits `ButtonGroup` when omitted and falls back to `'outline'`. | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | - |
| `size` | Button size; resolves from `Button`, `ButtonGroup`, then `ConfigProvider` before falling back to `'md'`. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `component` | Underlying HTML element; use `component="a"` with `href` for navigation. | `'button' \| 'a'` | `'button'` |
| `htmlType` | Native `type` attribute when rendering a `button` element. | `'button' \| 'submit' \| 'reset'` | `'button'` |
| `href` | Target URL when `component="a"`. Disabled and loading states block activation and remove the effective `href`. | `string` | - |
| `form` | Associates a submit or reset button with an external form by its ID. | `string` | - |
| `formAction` | Overrides the form submission target; React 19 accepts a function to override the form action for that submitter. | `string \| ((formData: FormData) => void \| Promise<void>)` | - |
| `shape` | Outer corner shape; inherits `ButtonGroup` when omitted and falls back to `"default"`. | `"default" \| "rounded" \| "pill" \| "circle"` | - |
| `block` | Expands the button to fill the available width. | `boolean` | `false` |
| `disabled` | Blocks activation. An omitted value inherits `ButtonGroup`, and an explicit `false` overrides a disabled group. Native buttons also follow `fieldset` rules, including the first `legend` exception. | `boolean` | - |
| `loading` | Displays busy feedback, sets `aria-busy="true"`, and blocks activation. The caller owns the loading state. | `boolean` | `false` |
| `loadingMode` | `'default'` shows an inline indicator, `'fill'` covers the button surface while preserving its accessible label, and `'line'` renders a bottom progress line. | `'default' \| 'fill' \| 'line'` | `'default'` |
| `loadingType` | Spinner animation style. | `'circle' \| 'wave' \| 'cube' \| 'rect' \| 'disappear'` | `'circle'` |
| `loadingSize` | Indicator size accepting a size key or pixel number; defaults to the button size (unused in `'line'` mode). | `ComponentSize \| number`<br>`ComponentSize: 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `loadingColor` | Indicator color; `'line'` mode uses only this color setting. | `string` | `'currentColor'` |
| `stacked` | Places the icon above the label; inherits `ButtonGroup` when omitted and defaults to `false`. | `boolean` | - |
| `color` | Custom appearance base color; can inherit from `ButtonGroup`. | `string` | - |
| `textColor` | Custom text color; can inherit from `ButtonGroup`. | `string` | - |
| `elevation` | Shadow level for the `'default'` variant; `true` means level `1`, and numbers are rounded and clamped to `0–24`. `ButtonGroup` owns the shadow for grouped buttons. | `boolean \| number` | `false` |
| `ripple` | Enables the action ripple effect. | `boolean` | `true` |
| `focusable` | Keeps the button in sequential `Tab` navigation when `true`; turning it off removes it from the Tab order. | `boolean` | `true` |
| `autofocus` | Component-level initial focus flag. | `boolean` | `false` |
| `autoFocus` | Native React initial focus attribute. | `boolean` | - |
| `aria-label` | Native ARIA label forwarded to the root; always name icon-only buttons with an accessible label. | `string` | - |
| `aria-labelledby` | Native ARIA labelledby ID reference forwarded to the root. | `string` | - |
| `aria-busy` | Native ARIA busy attribute; internal `loading` sets `aria-busy` to `true` automatically. | `Booleanish` | - |

### Button Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `icon` | `ReactNode` | Icon node rendered beside (or above when `stacked`) the label. |
| `children` | `ReactNode` | Button label content. `loadingMode="fill"` visually covers the label while keeping it available to assistive technology. |

### Button Events

Disabled and loading states block activation and remove the effective `href`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement \| HTMLAnchorElement>) => void \| Promise<unknown>` | Reports native activation through a React mouse event; manage `loading` via component state. If the callback returns a promise that rejects, the button reports the error through its browser window. A synchronous click on the same button from its capture or bubble callback triggers only one activation, and a submit button submits once. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Native keydown handler attached to the rendered `button` or `a` element. |
| `onPointerDown` | `(event: PointerEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Native pointerdown handler attached to the rendered `button` or `a` element. |
| `onTouchStart` | `(event: TouchEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Native touchstart handler attached to the rendered `button` or `a` element. |
| `onFocus` | `(event: FocusEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Native focus handler attached to the rendered `button` or `a` element. |
| `onBlur` | `(event: FocusEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Native blur handler attached to the rendered `button` or `a` element. |

### Button Methods

`ref` (`ButtonInstance`, `HTMLButtonElement | HTMLAnchorElement`) resolves to the native `button` or `a` element.

### ButtonGroup Props

`Button.Group` and `ButtonGroup` expose the same component, using `role="group"` on the root by default. Explicit props on child buttons take precedence over group defaults.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `status` | Default semantic status inherited by child buttons. | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `size` | Default size inherited by child buttons; inherits `ConfigProvider` when omitted. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `variant` | Default visual variant inherited by child buttons. | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'outline'` |
| `shape` | Default outer corner shape inherited by child buttons. | `'default' \| 'rounded' \| 'pill'` | `'default'` |
| `color` | Default base color inherited by child buttons. | `string` | - |
| `textColor` | Default text color inherited by child buttons. | `string` | - |
| `disabled` | Default disabled state applied to child buttons; an explicit `disabled={false}` on a child overrides it. | `boolean` | `false` |
| `stacked` | Default stacked icon layout applied to child buttons. | `boolean` | `false` |
| `vertical` | Arranges direct child buttons vertically (`true`) or horizontally (`false`). | `boolean` | `false` |
| `elevation` | Supplies a unified shadow for the group when using the enabled `'default'` variant. | `boolean \| number` | `false` |
| `aria-label` | Accessible label for a named button group (`role="group"`). | `string` | - |
| `aria-labelledby` | Element ID reference naming the button group (`role="group"`). | `string` | - |

### ButtonGroup Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Grouped child buttons; joined styling applies to adjacent button nodes directly inside the group. |

### ButtonGroup Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Receives runtime clicks bubbling from child buttons along the normal React event path. |

### ButtonGroup Methods

`ref` (`ButtonGroupInstance`) resolves to the native group `HTMLDivElement` augmented with a read-only `buttonGroupProvider` view of its effective settings.

## Types

```ts
import {
  Button,
  ButtonGroup,
  type ButtonGroupInstance,
  type ButtonGroupProps,
  type ButtonInstance,
  type ButtonLoadingMode,
  type ButtonProps,
  type ButtonShape,
  type ButtonVariant,
  type LoadingType,
} from '@cedar-design/ui-react'

import {
  type ButtonOwnProps,
} from '@cedar-design/ui-react/button'
```

```ts
export type ButtonVariant = (typeof buttonVariants)[number]
export type ButtonLoadingMode = (typeof buttonLoadingModes)[number]
export type ButtonInstance = HTMLButtonElement | HTMLAnchorElement
```

## CSS Variables

Button exposes 58 appearance tokens. `{status}-color` controls the solid background, `{status}-foreground-color` controls text/outline/tonal foreground, and `{status}-tonal-color` controls soft backgrounds. `solid-text-color` and `solid-state-layer-color` are shared by semantic statuses; default/tertiary foregrounds and primary/tertiary state layers retain theme-specific roles.

Sizes use xs/sm/md/lg/xl. Font sizes, transition duration, focus width/offset and stacked-height increments reuse system variables. Button groups and stacked buttons share border-radius. Four state opacity variables preserve hover/active differences. loading-duration controls only the bottom progress line; Loading controls other loading animations. Internal variables and fixed animation geometry are not public customization points.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                   | Default / condition                                                                                                       | Affected styles                                                                                                                 |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `--c-button-border-radius`                 | `var(--c-sys-control-border-radius)`                                                                                             | `border-bottom-left-radius`, `border-bottom-right-radius`, `border-radius`, `border-top-left-radius`, `border-top-right-radius` |
| `--c-button-border-width`                  | `var(--c-sys-control-border-width)`                                                                                       | `border-left`, `border-right`, `border-top`, `border-width`, `margin-left`, `margin-right`, `margin-top`                        |
| `--c-button-box-shadow`                    | `none`                                                                                                                    | `box-shadow`                                                                                                                    |
| `--c-button-content-gap`                   | `var(--c-sys-space-3)`                                                                                                    | `gap`                                                                                                                           |
| `--c-button-danger-color`                  | `var(--c-sys-color-status-danger)`                                                                                        | `background-color`, `border-color`, `color`                                                                                     |
| `--c-button-danger-color-disabled`         | `color-mix(in srgb, var(--c-button-danger-color) 42%, var(--c-sys-color-surface-default))`                                | `background-color`, `border-color`, `color`                                                                                     |
| `--c-button-danger-foreground-color`       | `var(--c-button-danger-color)`                                                                                            | `background-color`, `color`                                                                                                     |
| `--c-button-danger-standard-text-color`    | `var(--c-button-danger-foreground-color)`                                                                                 | `color`                                                                                                                         |
| `--c-button-danger-tonal-color`            | `color-mix(in srgb, var(--c-button-danger-foreground-color) var(--c-sys-recipe-tonal-mix), transparent)`                  | `background-color`                                                                                                              |
| `--c-button-default-color`                 | `var(--c-sys-color-status-default)`                                                                                       | `background-color`                                                                                                              |
| `--c-button-default-foreground-color`      | `var(--c-sys-color-content-primary)`                                                                                      | `background-color`, `color`                                                                                                     |
| `--c-button-default-standard-text-color`   | `var(--c-button-default-foreground-color)`                                                                                | `color`                                                                                                                         |
| `--c-button-default-state-layer-color`     | `var(--c-sys-color-content-on-default)`                                                                                   | `background-color`                                                                                                              |
| `--c-button-default-text-color`            | `var(--c-sys-color-content-on-default)`                                                                                   | `color`                                                                                                                         |
| `--c-button-default-tonal-color`           | `color-mix(in srgb, var(--c-button-default-foreground-color) var(--c-sys-recipe-tonal-neutral-default), transparent)`     | `background-color`                                                                                                              |
| `--c-button-color-disabled`                | `var(--c-sys-color-fill-subtle)`                                                                                                   | `background-color`                                                                                                              |
| `--c-button-disabled-solid-text-color`     | `var(--c-sys-color-content-on-dark)`<br>`rgba(255, 255, 255, 0.3)` (`:root[cedar-theme='dark']`)                          | `color`                                                                                                                         |
| `--c-button-text-color-disabled`           | `var(--c-sys-color-content-disabled)`                                                                                     | `color`                                                                                                                         |
| `--c-button-color-focus`                   | `var(--c-sys-color-accent)`                                                                                               | Component styling                                                                                                               |
| `--c-button-focus-ring-color`              | `var(--c-sys-focus-ring-color)`                                                                                           | `outline`                                                                                                                       |
| `--c-button-focus-ring-offset`             | `var(--c-sys-focus-ring-offset)`                                                                                          | `outline-offset`                                                                                                                |
| `--c-button-focus-ring-width`              | `var(--c-sys-focus-ring-width)`                                                                                           | `outline`                                                                                                                       |
| `--c-button-info-color`                    | `var(--c-sys-color-status-info)`                                                                                          | `background-color`, `border-color`, `color`                                                                                     |
| `--c-button-info-color-disabled`           | `color-mix(in srgb, var(--c-button-info-color) 42%, var(--c-sys-color-surface-default))`                                  | `background-color`, `border-color`, `color`                                                                                     |
| `--c-button-info-foreground-color`         | `var(--c-button-info-color)`                                                                                              | `background-color`, `color`                                                                                                     |
| `--c-button-info-standard-text-color`      | `var(--c-button-info-foreground-color)`                                                                                   | `color`                                                                                                                         |
| `--c-button-info-tonal-color`              | `color-mix(in srgb, var(--c-button-info-foreground-color) var(--c-sys-recipe-tonal-mix), transparent)`                    | `background-color`                                                                                                              |
| `--c-button-lg-height`                     | `var(--c-sys-control-height-md)`                                                                                          | `height`, `min-width`, `width`                                                                                                  |
| `--c-button-lg-padding`                    | `0 var(--c-sys-space-7)`                                                                                                  | `padding`                                                                                                                       |
| `--c-button-loading-duration`              | `1s`                                                                                                                      | `animation`                                                                                                                     |
| `--c-button-loading-line-height`           | `3px`                                                                                                                     | `height`                                                                                                                        |
| `--c-button-md-height`                     | `var(--c-sys-control-height-sm)`                                                                                          | `height`, `min-height`, `min-width`, `width`                                                                                    |
| `--c-button-md-padding`                    | `0 var(--c-sys-space-6)`                                                                                                  | `padding`                                                                                                                       |
| `--c-button-outline-border-color`          | `var(--c-sys-color-border-default)`                                                                                       | `border-color`                                                                                                                  |
| `--c-button-plain-state-opacity-active`    | `var(--c-sys-state-plain-opacity-active)`                                                                                 | `opacity`                                                                                                                       |
| `--c-button-plain-state-opacity-hover`     | `var(--c-sys-state-plain-opacity-hover)`                                                                                  | `opacity`                                                                                                                       |
| `--c-button-primary-color`                 | `var(--c-sys-color-action-primary)`                                                                                       | `background-color`, `border-color`, `color`                                                                                     |
| `--c-button-primary-color-disabled`        | `color-mix(in srgb, var(--c-button-primary-color) 42%, var(--c-sys-color-surface-default))`                               | `background-color`, `border-color`, `color`                                                                                     |
| `--c-button-primary-foreground-color`      | `var(--c-button-primary-color)`                                                                                           | `background-color`, `color`                                                                                                     |
| `--c-button-primary-standard-text-color`   | `var(--c-button-primary-foreground-color)`                                                                                | `color`                                                                                                                         |
| `--c-button-primary-state-layer-color`     | `var(--c-button-solid-state-layer-color)`                                                                                 | `background-color`                                                                                                              |
| `--c-button-primary-tonal-color`           | `color-mix(in srgb, var(--c-button-primary-foreground-color) var(--c-sys-recipe-tonal-mix), transparent)`                 | `background-color`                                                                                                              |
| `--c-button-secondary-color`               | `var(--c-sys-color-status-secondary)`                                                                                     | `background-color`                                                                                                              |
| `--c-button-secondary-foreground-color`    | `var(--c-sys-color-content-secondary)`                                                                                    | `background-color`, `color`                                                                                                     |
| `--c-button-secondary-standard-text-color` | `var(--c-button-secondary-foreground-color)`                                                                              | `color`                                                                                                                         |
| `--c-button-secondary-tonal-color`         | `color-mix(in srgb, var(--c-button-secondary-foreground-color) var(--c-sys-recipe-tonal-neutral-secondary), transparent)` | `background-color`                                                                                                              |
| `--c-button-sm-height`                     | `var(--c-sys-control-height-xs)`                                                                                          | `height`, `min-width`, `width`                                                                                                  |
| `--c-button-sm-padding`                    | `0 var(--c-sys-space-5)`                                                                                                  | `padding`                                                                                                                       |
| `--c-button-solid-state-layer-color`       | `var(--c-sys-color-content-on-dark)`                                                                                      | `background-color`                                                                                                              |
| `--c-button-solid-text-color`              | `var(--c-sys-color-content-on-action)`                                                                                    | `color`                                                                                                                         |
| `--c-button-stacked-gap`                   | `var(--c-sys-space-2)`                                                                                                    | `gap`, `min-height`, `min-width`                                                                                                |
| `--c-button-state-layer-color`             | `var(--c-sys-color-surface-page)`                                                                                         | `background-color`                                                                                                              |
| `--c-button-state-opacity-active`          | `var(--c-sys-state-opacity-active)`                                                                                       | `opacity`                                                                                                                       |
| `--c-button-state-opacity-hover`           | `var(--c-sys-state-opacity-hover)`                                                                                        | `opacity`                                                                                                                       |
| `--c-button-success-color`                 | `var(--c-sys-color-status-success)`                                                                                       | `background-color`, `border-color`, `color`                                                                                     |
| `--c-button-success-color-disabled`        | `color-mix(in srgb, var(--c-button-success-color) 42%, var(--c-sys-color-surface-default))`                               | `background-color`, `border-color`, `color`                                                                                     |
| `--c-button-success-foreground-color`      | `var(--c-button-success-color)`                                                                                           | `background-color`, `color`                                                                                                     |
| `--c-button-success-standard-text-color`   | `var(--c-button-success-foreground-color)`                                                                                | `color`                                                                                                                         |
| `--c-button-success-tonal-color`           | `color-mix(in srgb, var(--c-button-success-foreground-color) var(--c-sys-recipe-tonal-mix), transparent)`                 | `background-color`                                                                                                              |
| `--c-button-tertiary-color`                | `var(--c-sys-color-status-tertiary)`                                                                                      | `background-color`                                                                                                              |
| `--c-button-tertiary-foreground-color`     | `var(--c-sys-color-content-tertiary)`                                                                                     | `background-color`, `color`                                                                                                     |
| `--c-button-tertiary-standard-text-color`  | `var(--c-button-tertiary-foreground-color)`                                                                               | `color`                                                                                                                         |
| `--c-button-tertiary-state-layer-color`    | `var(--c-sys-color-content-on-bright)`<br>`var(--c-sys-color-content-on-dark)` (`:root[cedar-theme='dark']`)              | `background-color`                                                                                                              |
| `--c-button-tertiary-text-color`           | `var(--c-sys-color-content-on-tertiary)`                                                                                  | `color`                                                                                                                         |
| `--c-button-tertiary-tonal-color`          | `color-mix(in srgb, var(--c-button-tertiary-foreground-color) var(--c-sys-recipe-tonal-neutral-tertiary), transparent)`   | `background-color`                                                                                                              |
| `--c-button-warning-color`                 | `var(--c-sys-color-status-warning)`                                                                                       | `background-color`, `border-color`, `color`                                                                                     |
| `--c-button-warning-color-disabled`        | `color-mix(in srgb, var(--c-button-warning-color) 42%, var(--c-sys-color-surface-default))`                               | `background-color`, `border-color`, `color`                                                                                     |
| `--c-button-warning-foreground-color`      | `var(--c-button-warning-color)`                                                                                           | `background-color`, `color`                                                                                                     |
| `--c-button-warning-standard-text-color`   | `var(--c-button-warning-foreground-color)`                                                                                | `color`                                                                                                                         |
| `--c-button-warning-tonal-color`           | `color-mix(in srgb, var(--c-button-warning-foreground-color) var(--c-sys-recipe-tonal-mix), transparent)`                 | `background-color`                                                                                                              |
| `--c-button-xl-height`                     | `var(--c-sys-control-height-xl)`                                                                                          | `height`, `min-width`, `width`                                                                                                  |
| `--c-button-xl-padding`                    | `0 var(--c-sys-space-8)`                                                                                                  | `padding`                                                                                                                       |
| `--c-button-xs-height`                     | `calc(var(--c-sys-control-height-xs) - 4px)`                                                                              | `height`, `min-width`, `width`                                                                                                  |
| `--c-button-xs-padding`                    | `0 var(--c-sys-space-4)`                                                                                                  | `padding`                                                                                                                       |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-button-border-radius: var(--c-sys-control-border-radius);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
