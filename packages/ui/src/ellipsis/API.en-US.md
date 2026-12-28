## API

Import `Ellipsis`, `EllipsisProps`, and `EllipsisInstance` from `@cedar-design/ui-react/ellipsis`, and its stylesheet from `@cedar-design/ui-react/ellipsis/style`.

### Ellipsis Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `lineClamp` | Number of lines before clamping (finite number of at least `1`); defaults to single-line truncation when omitted. Ensure the container has a bounded width. | `number \| string` | - |
| `expandTrigger` | Set to `'click'` to toggle expansion via pointer click, `Enter`, or `Space`. | `'click'` | - |
| `expand` | Controlled expanded state. | `boolean` | - |
| `defaultExpand` | Initial uncontrolled expanded state. | `boolean` | `false` |
| `tooltip` | Enables the `Tooltip` by default; pass `false` to disable it, or pass `Tooltip` options. Tooltip content resolves from `tooltipContent`, then `tooltip.content`, then `children`. | `boolean \| Omit<TooltipProps, 'children'>` | `true` |

### Ellipsis Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content truncated by the ellipsis container. |
| `tooltipContent` | `ReactNode` | Explicit content shown inside the tooltip; takes precedence over `tooltip.content` and `children`. |

### Ellipsis Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onExpandChange` | `(expanded: boolean) => void` | Receives the requested expanded state when toggled under `expandTrigger="click"`. |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Runs on clicks inside the ellipsis element; calling `event.preventDefault()` prevents built-in toggling. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | Runs on key presses on the ellipsis element; calling `event.preventDefault()` prevents `Enter` / `Space` toggling. |

### Ellipsis Methods

`ref` (`EllipsisInstance`, `HTMLDivElement`) points to the root `div` element.

## Types

```ts
import {
  Ellipsis,
  type EllipsisExpandTrigger,
  type EllipsisInstance,
  type EllipsisProps,
} from '@cedar-design/ui-react'
```

```ts
export type EllipsisExpandTrigger = "click"
export type EllipsisInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                    | Default / condition                 | Affected styles   |
| --------------------------- | ----------------------------------- | ----------------- |
| `--c-ellipsis-color-focus`  | `var(--c-sys-color-action-primary)` | Component styling |
| `--c-ellipsis-focus-offset` | `2px`                               | Component styling |
| `--c-ellipsis-focus-width`  | `2px`                               | Component styling |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-ellipsis-color-focus: var(--c-sys-color-action-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
