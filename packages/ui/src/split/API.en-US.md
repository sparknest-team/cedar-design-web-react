## API

Import `Split` along with `SplitProps`, `SplitInstance`, and `splitProps` from `@cedar-design/ui-react/split`, and load `@cedar-design/ui-react/split/style` for component styles.

### Split Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `component` | HTML tag name rendered for the root container. | `string` | `'div'` |
| `orientation` | Split axis. `'horizontal'` places panes side by side; `'vertical'` places the first pane above the second. | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `size` | Controlled size of the first pane, accepting a ratio (`0` to `1`), percentage string, or pixel string (such as `'240px'`). Ratio and percentage inputs emit a ratio number; pixel inputs emit a pixel string. | `number \| string` | - |
| `defaultSize` | Initial uncontrolled size of the first pane. Defaults to a `0.5` ratio. | `number \| string` | `0.5` |
| `min` | Minimum size constraint for the first pane. Bounds may mix ratios and pixels and are recalculated when the container changes. | `number \| string` | - |
| `max` | Maximum size constraint for the first pane. Bounds may mix ratios and pixels and are recalculated when the container changes. | `number \| string` | - |
| `disabled` | Disables pointer and keyboard resizing (omitting the separator element when disabled). | `boolean` | `false` |
| `ariaLabel` | Accessible name for the separator (`role="separator"`), falling back to the localized default label when omitted. Arrow keys change size by `10px`, or `50px` with `Shift`; `Home` and `End` move to the bounds. | `string` | - |

### Split Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `first` | `ReactNode` | React content for the first pane. |
| `second` | `ReactNode` | React content for the second pane. |
| `resizeTrigger` | `ReactNode` | Custom content replacing the entire resize handle. |
| `resizeTriggerIcon` | `ReactNode` | Custom icon inside the default resize handle wrapper. |

### Split Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onSizeChange` | `(size: number \| string) => void` | Fired when the first pane size changes. Receives a pixel string for pixel inputs or a numeric ratio for ratio and percentage inputs. |
| `onMoveStart` | `(event: MouseEvent) => void` | Fired when dragging begins on the separator. |
| `onMoving` | `(event: MouseEvent) => void` | Fired continuously while dragging the separator. |
| `onMoveEnd` | `(event: MouseEvent) => void` | Fired when dragging ends. |

### Split Methods

`ref` (`SplitInstance`) points to the root `HTMLElement` rendered by `component`.

## Types

```ts
import {
  Split,
  type SplitInstance,
  type SplitProps,
} from '@cedar-design/ui-react'
```

```ts
export type SplitInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                              | Default / condition        | Affected styles       |
| ------------------------------------- | -------------------------- | --------------------- |
| `--c-split-trigger-background-color`  | `var(--c-color-neutral-3)` | `background-color`    |
| `--c-split-trigger-icon-font-size`    | `12px`                     | `font-size`, `margin` |
| `--c-split-trigger-icon-color`        | `var(--c-sys-color-content-primary)`    | `color`               |
| `--c-split-trigger-icon-wrapper-size` | `6px`                      | `height`, `width`     |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-split-trigger-icon-font-size: 12px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
