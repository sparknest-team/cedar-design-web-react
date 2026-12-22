## API

Import `Divider`, `DividerProps`, and `DividerInstance` from `@cedar-design/ui-react/divider`, and its stylesheet from `@cedar-design/ui-react/divider/style`.

### Divider Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `orientation` | Horizontal or vertical divider orientation. | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `description` | Plain-text divider label; `children` take precedence when provided. | `string` | - |
| `textAlign` | Positions the divider label at `start`, `center`, or `end`. | `'start' \| 'center' \| 'end'` | `'center'` |
| `inset` | Inset along the line axis; accepts a size preset, numeric/CSS length, or `[start, end]` pair. | `DividerSize` (`ComponentSize \| number \| string \| [Length] \| [Length, Length]`) | - |
| `spacing` | Spacing perpendicular to the divider; accepts a size preset, numeric/CSS length, or `[start, end]` pair. | `DividerSize` | `'md'` |
| `type` | Line stroke style. | `'solid' \| 'dashed' \| 'dotted' \| 'double'` | `'solid'` |
| `hairline` | Uses the theme’s hairline width instead of a custom `thickness`. | `boolean` | `false` |
| `thickness` | Custom stroke thickness in pixels (finite number `>= 1`, used when `hairline` is `false`). | `number` | - |
| `color` | Custom divider stroke color. | `string` | - |
| `opacity` | Custom divider opacity (`0–1`). | `number` | - |

### Divider Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom label content rendered inside the divider; takes precedence over `description`. |

### Divider Methods

`ref` (`DividerInstance`, `HTMLDivElement`) points to the root `div` element.

## Types

```ts
import {
  Divider,
  type DividerInstance,
  type DividerOrientation,
  type DividerProps,
  type DividerSize,
  type DividerSizePreset,
  type DividerTextAlign,
  type DividerType,
} from '@cedar-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                        | Default / condition                    | Affected styles                                         |
| ----------------------------------------------- | -------------------------------------- | ------------------------------------------------------- |
| `--c-divider-border-width`                      | `1px`                                  | `border-inline-start-width`, `border-top-width`         |
| `--c-divider-color`                             | `var(--c-sys-color-border-default)`    | `border-inline-start-color`, `border-top-color`         |
| `--c-divider-orientation-horizontal-inset-lg`   | `32px`                                 | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--c-divider-orientation-horizontal-inset-md`   | `24px`                                 | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--c-divider-orientation-horizontal-inset-sm`   | `16px`                                 | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--c-divider-orientation-horizontal-inset-xl`   | `40px`                                 | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--c-divider-orientation-horizontal-inset-xs`   | `12px`                                 | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--c-divider-orientation-horizontal-spacing-lg` | `24px`                                 | `margin-block-end`, `margin-block-start`                |
| `--c-divider-orientation-horizontal-spacing-md` | `16px`                                 | `margin-block-end`, `margin-block-start`                |
| `--c-divider-orientation-horizontal-spacing-sm` | `12px`                                 | `margin-block-end`, `margin-block-start`                |
| `--c-divider-orientation-horizontal-spacing-xl` | `32px`                                 | `margin-block-end`, `margin-block-start`                |
| `--c-divider-orientation-horizontal-spacing-xs` | `8px`                                  | `margin-block-end`, `margin-block-start`                |
| `--c-divider-orientation-vertical-inset-lg`     | `8px`                                  | `margin-block-end`, `margin-block-start`, `max-height`  |
| `--c-divider-orientation-vertical-inset-md`     | `6px`                                  | `margin-block-end`, `margin-block-start`, `max-height`  |
| `--c-divider-orientation-vertical-inset-sm`     | `4px`                                  | `margin-block-end`, `margin-block-start`, `max-height`  |
| `--c-divider-orientation-vertical-inset-xl`     | `12px`                                 | `margin-block-end`, `margin-block-start`, `max-height`  |
| `--c-divider-orientation-vertical-inset-xs`     | `2px`                                  | `margin-block-end`, `margin-block-start`, `max-height`  |
| `--c-divider-orientation-vertical-spacing-lg`   | `16px`                                 | `margin-inline-end`, `margin-inline-start`              |
| `--c-divider-orientation-vertical-spacing-md`   | `12px`                                 | `margin-inline-end`, `margin-inline-start`              |
| `--c-divider-orientation-vertical-spacing-sm`   | `8px`                                  | `margin-inline-end`, `margin-inline-start`              |
| `--c-divider-orientation-vertical-spacing-xl`   | `24px`                                 | `margin-inline-end`, `margin-inline-start`              |
| `--c-divider-orientation-vertical-spacing-xs`   | `4px`                                  | `margin-inline-end`, `margin-inline-start`              |
| `--c-divider-text-align-inset`                  | `24px`                                 | `height`, `width`                                       |
| `--c-divider-text-color`                        | `var(--c-sys-color-content-secondary)` | `color`                                                 |
| `--c-divider-text-padding`                      | `16px`                                 | `padding`                                               |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-divider-color: var(--c-sys-color-border-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
