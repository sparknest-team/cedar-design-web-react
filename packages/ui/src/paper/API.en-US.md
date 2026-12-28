## API

# Paper API

`Paper` renders a surface around its children and forwards remaining native `div` attributes.

### Paper Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `bordered` | Adds a border independently of the shadow. | `boolean` | `false` |
| `elevation` | Shadow elevation level. `true` selects level 2; numeric levels round and clamp to `0`–`24`. | `boolean \| number` | `false` |
| `width` | Surface width. Accepts CSS lengths and expressions; nonnegative numbers and numeric strings are treated as pixels (`px`). Inline `style` can override this value. | `number \| string` | `-` |
| `height` | Surface height. Accepts CSS lengths and expressions; nonnegative numbers and numeric strings are treated as pixels (`px`). Inline `style` can override this value. | `number \| string` | `-` |
| `radius` | Border radius. Accepts CSS lengths and expressions; nonnegative numbers and numeric strings are treated as pixels (`px`). Inline `style` can override this value. | `number \| string` | `-` |
| `round` | Sets a `50%` border radius so the surface is circular when width and height are equal. An explicit `radius` takes precedence. | `boolean` | `false` |
| `inline` | Switches the surface display to `inline-flex`. | `boolean` | `false` |
| `ripple` | Enables ripple interaction feedback on the surface without implying button semantics. | `boolean` | `false` |

### Paper Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Supplies the surface content. Place a native button inside the surface when keyboard actions are needed. |

### Paper Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `MouseEventHandler<HTMLDivElement>` | Receives the React mouse event when a click occurs on the rendered surface or its DOM descendants. |

### Paper Methods

`ref` (`PaperInstance`) refers to the root `HTMLDivElement`.

## Types

```ts
import {
  Paper,
  type PaperInstance,
  type PaperProps,
} from '@cedar-design/ui-react'
```

## CSS Variables

Built-in themes can override backgrounds/radii. bordered=false reserves no border space; enabled borders use border-box and count within fixed dimensions. Background, border and shadow are independent.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                        | Default / condition                      | Affected styles |
| ------------------------------- | ---------------------------------------- | --------------- |
| `--c-paper-background-color`    | `var(--c-sys-color-surface-default)`     | `background`    |
| `--c-paper-border-color`        | `var(--c-sys-surface-card-border-color)` | `border`        |
| `--c-paper-border-radius`       | `var(--c-sys-surface-card-border-radius)`       | `border-radius` |
| `--c-paper-border-width`        | `var(--c-sys-surface-card-border-width)` | `border`        |
| `--c-paper-box-shadow`          | `var(--c-sys-surface-card-shadow)`       | `box-shadow`    |
| `--c-paper-transition-duration` | `var(--c-sys-motion-duration-slow)`      | `transition`    |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-paper-background-color: var(--c-sys-color-surface-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
