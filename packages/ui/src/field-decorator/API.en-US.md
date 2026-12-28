## API

Import `FieldDecorator`, `FieldDecoratorProps`, and `FieldDecoratorInstance` from `@cedar-design/ui-react/field-decorator`, and its stylesheet from `@cedar-design/ui-react/field-decorator/style`. `FieldDecorator` adds a border, floating label, loading indicator, and adornments around the control passed as `children`; pass the current field state from your control or form.

A composite control can supply its own accessible name—for example, `Date` uses the floating hint as a visual cue while its inner input carries the native name and description. Use `--c-field-*` CSS variables for shared styling, and apply caret styles directly on the native control.

### FieldDecorator Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `tag` | HTML element tag rendered for the outer wrapper. | `'div' \| 'span'` | `'div'` |
| `title` | Native `title` tooltip on the wrapper element. | `string` | - |
| `id` | Give the native child control the same `id` so the visible floating label associates with it. | `string` | - |
| `placeholder` | Label text displayed by the floating hint when `hint` is enabled. | `string` | - |
| `hint` | Enables the floating label; disabled by default. | `boolean` | `false` |
| `hintCenter` | Vertically centers an unfloated hint; set to `false` for multiline layouts. | `boolean` | `true` |
| `value` | Current field value used to float the label and toggle the clear button. `0` and `false` count as values, whereas `[]`, `""`, `null`, and `undefined` count as empty. | `unknown` | - |
| `focused` | Marks the wrapper as focused (floats the label and applies focus styling). | `boolean` | `false` |
| `composing` | Marks active IME composition so the floating label stays floated while composing. | `boolean` | `false` |
| `disabled` | Applies disabled shell styling; set native disabled state and accessible descriptions on the actual control. | `boolean` | `false` |
| `readOnly` | Applies read-only shell styling; set native `readOnly` on the actual control. | `boolean` | `false` |
| `status` | Semantic status color controlling border, underline, surface and focus ring | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `size` | Field wrapper size. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Visual shell variant. | `'outline' \| 'filled' \| 'standard'` | `'outline'` |
| `clearable` | Shows a clear button when the field is editable (neither disabled nor read-only) and filled. | `boolean` | `false` |
| `loading` | Marks the wrapper busy while keeping the control's disabled state independent. | `boolean` | `false` |
| `loadingMode` | `'default'` renders an inline indicator (customizable via `loadingIcon`); `'line'` renders a bottom progress line. | `'default' \| 'line'` | `'default'` |
| `cursor` | Custom CSS cursor on the wrapper when not disabled. | `CSSProperties['cursor']` | - |

### FieldDecorator Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Inner control wrapped by the decorator shell. |
| `prefix` | `ReactNode` | Adornment node rendered before the control. |
| `suffix` | `ReactNode` | Adornment node rendered after the control. |
| `loadingIcon` | `ReactNode` | Custom loading indicator icon when `loadingMode` is `'default'`. |
| `renderClearIcon` | `(scope: ClearIconScope) => ReactNode` | Custom clear button renderer; spread `scope.buttonProps` onto a custom button to preserve its accessible name, focus, and click behavior. |

### FieldDecorator Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClear` | `(event: MouseEvent<HTMLElement>) => void` | Fires when the clear button is activated, requesting a value reset from the caller. |

### FieldDecorator Methods

`ref` (`FieldDecoratorInstance`, `HTMLElement`) points to the outer `div` or `span` wrapper element.

## Types

```ts
import {
  FieldDecorator,
  type FieldDecoratorInstance,
  type FieldDecoratorLoadingMode,
  type FieldDecoratorLoadingProps,
  type FieldDecoratorOpenTriggerTarget,
  type FieldDecoratorProps,
  type FieldDecoratorSize,
  type FieldDecoratorVariant,
} from '@cedar-design/ui-react'
```

```ts
export type FieldDecoratorLoadingMode = (typeof fieldLoadingModes)[number]
export type FieldDecoratorVariant = NonNullable<InputProps["variant"]>
export type FieldDecoratorSize = NonNullable<InputProps["size"]>
export type FieldDecoratorInstance = HTMLElement
export type FieldDecoratorOpenTriggerTarget = "field" | "icon"
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                             | Default / condition                                                                                                      | Affected styles                                                                                                                                 |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `--c-field-blur-color`                               | `var(--c-sys-color-content-tertiary)`                                                                                    | `border-bottom`, `color`                                                                                                                        |
| `--c-field-border-radius`                            | `var(--c-sys-control-border-radius)`                                                                                            | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius`                     |
| `--c-field-border-width`                             | `var(--c-sys-control-border-width)`                                                                                      | `border`, `border-bottom`, `margin-inline-start`, `margin-left`, `min-height`, `outline`, `padding-inline-start`                                |
| `--c-field-box-shadow`                               | `none`                                                                                                                   | `box-shadow`                                                                                                                                    |
| `--c-field-caret-color`                              | `currentColor`                                                                                                           | `caret-color`                                                                                                                                   |
| `--c-field-clear-icon-color`                         | `var(--c-sys-color-content-secondary)`                                                                                   | `color`                                                                                                                                         |
| `--c-field-clear-icon-size`                          | `12px`                                                                                                                   | `font-size`                                                                                                                                     |
| `--c-field-clear-padding`                            | `2px`                                                                                                                    | `padding`                                                                                                                                       |
| `--c-field-clear-border-radius`                      | `50%`                                                                                                                    | `border-radius`                                                                                                                                 |
| `--c-field-clear-visibility`                         | `hidden`                                                                                                                 | `visibility`                                                                                                                                    |
| `--c-field-content-gap`                              | `8px`                                                                                                                    | `gap`, `padding-inline-end`, `padding-inline-start`                                                                                             |
| `--c-field-content-padding-vertical`                 | `5px`                                                                                                                    | `top`                                                                                                                                           |
| `--c-field-control-text-color`                       | `var(--c-sys-color-content-primary)`                                                                                     | `color`                                                                                                                                         |
| `--c-field-control-text-color-disabled`              | `var(--c-sys-color-content-disabled)`                                                                                    | `-webkit-text-fill-color`, `color`                                                                                                              |
| `--c-field-error-color`                              | `var(--c-sys-color-status-danger)`                                                                                       | Component styling                                                                                                                               |
| `--c-field-color-focus`                              | `var(--c-sys-color-accent)`                                                                                              | `border-bottom`, `border-bottom-color`, `color`, `outline`                                                                                      |
| `--c-field-hint-duration`                            | `0.2s`                                                                                                                   | `transition`                                                                                                                                    |
| `--c-field-hint-scale`                               | `0.75`                                                                                                                   | `font-size`, `top`, `transform`                                                                                                                 |
| `--c-field-hint-space`                               | `4px`                                                                                                                    | `padding`, `padding-inline-start`                                                                                                               |
| `--c-field-icon-size`                                | `14px`                                                                                                                   | `font-size`                                                                                                                                     |
| `--c-field-line-height`                              | `1.5`                                                                                                                    | `line-height`, `top`                                                                                                                            |
| `--c-field-loading-color`                            | `var(--c-field-color-focus)`                                                                                             | `color`                                                                                                                                         |
| `--c-field-loading-duration`                         | `1s`                                                                                                                     | `animation`                                                                                                                                     |
| `--c-field-loading-line-size`                        | `2px`                                                                                                                    | `height`                                                                                                                                        |
| `--c-field-padding-horizontal`                       | `12px`                                                                                                                   | `inset-inline-start`, `margin-inline-end`, `margin-inline-start`, `max-width`, `padding`, `padding-inline-end`, `padding-inline-start`, `width` |
| `--c-field-placeholder-text-color`                   | `var(--c-sys-color-content-tertiary)`                                                                                    | `color`                                                                                                                                         |
| `--c-field-prefix-text-color`                        | `var(--c-sys-color-content-secondary)`                                                                                   | `color`                                                                                                                                         |
| `--c-field-size-lg-font-size`                        | `14px`                                                                                                                   | `font-size`                                                                                                                                     |
| `--c-field-size-lg-height`                           | `var(--c-sys-control-height-md)`                                                                                         | `flex`, `height`, `min-height`, `padding`                                                                                                       |
| `--c-field-size-md-font-size`                        | `14px`                                                                                                                   | `font-size`                                                                                                                                     |
| `--c-field-size-md-height`                           | `var(--c-sys-control-height-sm)`                                                                                         | `flex`, `height`, `min-height`, `padding`                                                                                                       |
| `--c-field-size-sm-font-size`                        | `14px`                                                                                                                   | `font-size`                                                                                                                                     |
| `--c-field-size-sm-height`                           | `var(--c-sys-control-height-xs)`                                                                                         | `flex`, `height`, `min-height`, `padding`                                                                                                       |
| `--c-field-size-xl-font-size`                        | `16px`                                                                                                                   | `font-size`                                                                                                                                     |
| `--c-field-size-xl-height`                           | `var(--c-sys-control-height-xl)`                                                                                         | `flex`, `height`, `min-height`, `padding`                                                                                                       |
| `--c-field-size-xs-font-size`                        | `12px`                                                                                                                   | `font-size`                                                                                                                                     |
| `--c-field-size-xs-height`                           | `calc(var(--c-sys-control-height-xs) - 4px)`                                                                             | `flex`, `height`, `min-height`, `padding`                                                                                                       |
| `--c-field-status-danger-background-color`           | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-tonal-mix), var(--c-sys-color-surface-default))` | `background`                                                                                                                                    |
| `--c-field-status-danger-color`                      | `var(--c-sys-color-status-danger)`                                                                                       | `border-bottom-color`, `border-color`, `color`                                                                                                  |
| `--c-field-status-info-background-color`             | `color-mix(in srgb, var(--c-field-status-info-color) 12%, var(--c-field-variant-filled-background-color))`               | `background`                                                                                                                                    |
| `--c-field-status-info-color`                        | `var(--c-sys-color-status-info)`                                                                                         | `background`, `border-bottom-color`, `border-color`, `color`                                                                                    |
| `--c-field-status-primary-background-color`          | `color-mix(in srgb, var(--c-field-status-primary-color) 12%, var(--c-field-variant-filled-background-color))`            | `background`                                                                                                                                    |
| `--c-field-status-primary-color`                     | `var(--c-sys-color-action-primary)`                                                                                      | `background`, `border-bottom-color`, `border-color`, `color`                                                                                    |
| `--c-field-status-secondary-background-color`        | `color-mix(in srgb, var(--c-field-status-secondary-color) 10%, var(--c-field-variant-filled-background-color))`          | `background`                                                                                                                                    |
| `--c-field-status-secondary-color`                   | `var(--c-sys-color-content-secondary)`                                                                                   | `background`, `border-bottom-color`, `border-color`, `color`                                                                                    |
| `--c-field-status-success-background-color`          | `color-mix(in srgb, var(--c-field-status-success-color) 12%, var(--c-field-variant-filled-background-color))`            | `background`                                                                                                                                    |
| `--c-field-status-success-color`                     | `var(--c-sys-color-status-success)`                                                                                      | `background`, `border-bottom-color`, `border-color`, `color`                                                                                    |
| `--c-field-status-tertiary-background-color`         | `color-mix(in srgb, var(--c-field-status-tertiary-color) 10%, var(--c-field-variant-filled-background-color))`           | `background`                                                                                                                                    |
| `--c-field-status-tertiary-color`                    | `var(--c-sys-color-content-tertiary)`                                                                                    | `background`, `border-bottom-color`, `border-color`, `color`                                                                                    |
| `--c-field-status-warning-background-color`          | `color-mix(in srgb, var(--c-field-status-warning-color) 12%, var(--c-field-variant-filled-background-color))`            | `background`                                                                                                                                    |
| `--c-field-status-warning-color`                     | `var(--c-sys-color-status-warning)`                                                                                      | `background`, `border-bottom-color`, `border-color`, `color`                                                                                    |
| `--c-field-suffix-text-color`                        | `var(--c-sys-color-content-secondary)`                                                                                   | `color`                                                                                                                                         |
| `--c-field-variant-filled-background-color`          | `var(--c-sys-color-surface-muted)`                                                                                       | `background`                                                                                                                                    |
| `--c-field-variant-filled-background-color-disabled` | `var(--c-sys-color-fill-subtle)`                                                                                                  | `background`                                                                                                                                    |
| `--c-field-variant-filled-background-color-error`    | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-tonal-mix), var(--c-sys-color-surface-default))` | Component styling                                                                                                                               |
| `--c-field-variant-filled-background-color-focus`    | `var(--c-sys-color-fill-default)`                                                                                                  | `background`, `background-color`                                                                                                                |
| `--c-field-variant-filled-background-color-hover`    | `var(--c-sys-color-state-hover)`                                                                                         | `background`                                                                                                                                    |
| `--c-field-variant-filled-line-color`                | `transparent`                                                                                                            | `border-bottom`                                                                                                                                 |
| `--c-field-variant-filled-line-size`                 | `1px`                                                                                                                    | `border-bottom`                                                                                                                                 |
| `--c-field-variant-outline-background-color`         | `transparent`                                                                                                            | `background`, `background-color`                                                                                                                |
| `--c-field-variant-outline-border-color`             | `var(--c-sys-color-border-default)`                                                                                      | `border`, `border-color`                                                                                                                        |
| `--c-field-variant-outline-border-color-disabled`    | `var(--c-sys-color-border-subtle)`                                                                                       | `border-color`                                                                                                                                  |
| `--c-field-variant-outline-border-color-error`       | `var(--c-sys-color-status-danger)`                                                                                       | Component styling                                                                                                                               |
| `--c-field-variant-outline-border-color-focus`       | `var(--c-sys-color-accent)`                                                                                              | `border-color`                                                                                                                                  |
| `--c-field-variant-outline-border-color-hover`       | `color-mix(in srgb, var(--c-field-variant-outline-border-color) 80%, var(--c-sys-color-border-strong))`                  | `border-color`                                                                                                                                  |
| `--c-field-variant-standard-line-color`              | `var(--c-field-blur-color)`                                                                                              | `border-bottom`                                                                                                                                 |
| `--c-field-variant-standard-line-color-disabled`     | `var(--c-sys-color-border-subtle)`                                                                                       | `border-bottom-color`                                                                                                                           |
| `--c-field-variant-standard-line-color-error`        | `var(--c-field-error-color)`                                                                                             | Component styling                                                                                                                               |
| `--c-field-variant-standard-line-color-focus`        | `var(--c-field-color-focus)`                                                                                             | `border-bottom`, `border-bottom-color`                                                                                                          |
| `--c-field-variant-standard-line-size`               | `1px`                                                                                                                    | `border-bottom`                                                                                                                                 |
| `--c-field-variant-standard-line-size-focus`         | `2px`                                                                                                                    | `border-bottom`, `border-bottom-width`                                                                                                          |
| `--c-search-icon-color`                              | `var(--c-sys-color-content-secondary)`                                                                                   | `color`                                                                                                                                         |
| `--c-search-icon-size`                               | `14px`                                                                                                                   | `font-size`                                                                                                                                     |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-field-blur-color: var(--c-sys-color-content-tertiary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Custom styling

Prefix these suffixes with `--c-field-` / `--mp-field-`: `status-danger-color` and `status-danger-background` control danger (including validation failure) borders, underlines, filled backgrounds and icon/text colors; `variant-standard-line-color-disabled` controls standard disabled underlines and defaults to system border-subtle. Disabled overrides status colors, hover and focus, and all entries support local overrides.
