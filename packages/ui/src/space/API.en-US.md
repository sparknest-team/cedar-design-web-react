## API

Import `Space`, `SpaceProps`, and `SpaceInstance` from `@cedar-design/ui-react/space` and its stylesheet from `@cedar-design/ui-react/space/style`.

### Space Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `size` | Gap size. Accepts a named preset, a non-negative pixel number, a CSS length, or a `[rowGap, columnGap]` pair. Invalid values fall back to `'md'` and emit a warning in development. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number \| string \| [number \| string, number \| string]` | `'md'` |
| `direction` | Layout direction, arranging items in a row or column. Native reading direction (LTR / RTL) determines where a horizontal row starts. | `'row' \| 'column'` | `'row'` |
| `align` | Cross-axis alignment. When omitted, defaults to `'center'` when `direction` is `'row'` and `'stretch'` when `direction` is `'column'`. | `'flex-start' \| 'flex-end' \| 'center' \| 'baseline' \| 'stretch'` | - |
| `justify` | Main-axis alignment. | `'flex-start' \| 'flex-end' \| 'center' \| 'space-around' \| 'space-between' \| 'space-evenly'` | `'flex-start'` |
| `wrap` | Whether items can wrap onto multiple lines. | `boolean` | `false` |
| `block` | Whether to use block-level flex layout (`false` uses inline layout). | `boolean` | `true` |

### Space Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `split` | `ReactNode` | Separator content inserted between adjacent items. The last item has no trailing separator. |
| `children` | `ReactNode` | Grouped items to arrange (`Fragment` nodes are flattened and whitespace-only strings are skipped). |

### Space Methods

`ref` (`SpaceInstance`) points to the native wrapper `HTMLDivElement` element.

## Types

```ts
import {
  Space,
  type SpaceAlign,
  type SpaceDirection,
  type SpaceInstance,
  type SpaceJustify,
  type SpaceProps,
  type SpaceSize,
} from '@cedar-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                       | Default / condition    | Affected styles   |
| ------------------------------ | ---------------------- | ----------------- |
| `--c-space-size-lg-column-gap` | `var(--c-sys-space-5)` | Component styling |
| `--c-space-size-lg-row-gap`    | `var(--c-sys-space-6)` | Component styling |
| `--c-space-size-md-column-gap` | `var(--c-sys-space-4)` | Component styling |
| `--c-space-size-md-row-gap`    | `var(--c-sys-space-5)` | Component styling |
| `--c-space-size-sm-column-gap` | `var(--c-sys-space-3)` | Component styling |
| `--c-space-size-sm-row-gap`    | `var(--c-sys-space-4)` | Component styling |
| `--c-space-size-xl-column-gap` | `var(--c-sys-space-6)` | Component styling |
| `--c-space-size-xl-row-gap`    | `var(--c-sys-space-8)` | Component styling |
| `--c-space-size-xs-column-gap` | `var(--c-sys-space-2)` | Component styling |
| `--c-space-size-xs-row-gap`    | `var(--c-sys-space-2)` | Component styling |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-space-size-lg-column-gap: var(--c-sys-space-5);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
