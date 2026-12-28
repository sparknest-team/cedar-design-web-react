## API

Import `Collapse`, `CollapseItem`, and their types from `@cedar-design/ui-react/collapse`, and the stylesheet from `@cedar-design/ui-react/collapse/style`.

### Collapse Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled array of expanded panel names. | `CollapseActiveNames` (`(string \| number)[]`) | - |
| `defaultValue` | Initial uncontrolled array of expanded panel names. | `CollapseActiveNames` | `[]` |
| `accordion` | Allows at most one expanded panel at a time when `true`. | `boolean` | `false` |
| `destroyOnHide` | Unmounts closed panel content after the exit transition finishes; can also be overridden on individual items. | `boolean` | `false` |
| `showExpandIcon` | Controls expand icon visibility across panels unless overridden on an individual item. | `boolean` | - |
| `expandIconPosition` | Position of the expand icon in panel headers. | `'left' \| 'right'` | `'left'` |
| `bordered` | Renders an outer border around the collapse group. | `boolean` | `true` |
| `divider` | Renders dividers between collapse items. | `boolean` | `true` |
| `offset` | Adds spacing offset around expanded panel items. | `boolean` | `false` |
| `flush` | Removes panel content padding while preserving header insets; can also be overridden on individual items. | `boolean` | `false` |

### Collapse Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `Collapse.Item` (`CollapseItem`) elements. |
| `expandIcon` | `(state: { expanded: boolean; disabled: boolean; position: 'left' \| 'right' }) => ReactNode` | Group-level custom expand icon renderer; an item-level `expandIcon` takes precedence. |

### Collapse Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(names: CollapseActiveNames) => void` | Reports the proposed array of expanded panel names first. |
| `onChange` | `(names: CollapseActiveNames, event: Event) => void` | Runs after `onValueChange` with the same proposed array and the triggering native event. |

### Collapse Methods

Access instance methods via `ref` (`CollapseInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `toggleAll` | `(options: { expand: boolean \| 'inverse'; skipDisabled?: boolean }) => void` | Expands all (`true`), collapses all (`false`), or inverts (`'inverse'`) panels; `skipDisabled` preserves the state of disabled panels. Uses the current configuration and has no effect in `accordion` mode. |

### CollapseItem Props

Use `Collapse.Item` or `CollapseItem` for individual panels.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `name` | Unique identifier of the panel item within `Collapse`. | `string \| number` (required) | - |
| `headingLevel` | Wraps the panel header toggle in a semantic heading level `1` through `6`. | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | - |
| `region` | Exposes the panel body as a named landmark region (`role="region"`) by default. | `boolean` | `true` |
| `disabled` | Prevents activating the panel toggle when `true`. | `boolean` | `false` |
| `showExpandIcon` | Shows or hides the expand icon for this item. | `boolean` | `true` |
| `destroyOnHide` | Unmounts this item's body content after its exit transition completes. | `boolean` | `false` |
| `flush` | Overrides `Collapse`'s `flush` setting for this item's body content padding. | `boolean` | - |

### CollapseItem Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Header title content of the panel. |
| `extra` | `ReactNode` | Header actions rendered separately from the title toggle button. |
| `children` | `ReactNode` | Collapsible body content of the panel. |
| `expandIcon` | `(state: { expanded: boolean; disabled: boolean; position: 'left' \| 'right' }) => ReactNode` | Item-specific expand icon renderer; overrides `Collapse`'s `expandIcon`. |

### CollapseItem Methods

`ref` (`CollapseItemInstance`, `HTMLDivElement`) points to the item's root `div` element.

## Types

```ts
import {
  CollapseItem,
  Collapse,
  type CollapseActiveNames,
  type CollapseExpandIconPosition,
  type CollapseExpandIconSlotProps,
  type CollapseInstance,
  type CollapseItemInstance,
  type CollapseItemProps,
  type CollapseItemSlots,
  type CollapseName,
  type CollapseProps,
  type CollapseSlots,
  type CollapseToggleAllOptions,
} from '@cedar-design/ui-react'
```

```ts
export type CollapseName = string | number
export type CollapseActiveNames = CollapseName[]
export type CollapseExpandIconPosition = "left" | "right"
export type CollapseItemInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                          | Default / condition                            | Affected styles                                                                                                                 |
| ------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `--c-collapse-border-color`                       | `var(--c-sys-surface-card-border-color)`       | `border`                                                                                                                        |
| `--c-collapse-border-radius`                      | `var(--c-sys-surface-card-border-radius)`             | `border-bottom-left-radius`, `border-bottom-right-radius`, `border-radius`, `border-top-left-radius`, `border-top-right-radius` |
| `--c-collapse-border-width`                       | `var(--c-sys-surface-card-border-width)`       | `border`, `margin-top`                                                                                                          |
| `--c-collapse-box-shadow`                         | `var(--c-sys-surface-card-shadow)`             | `box-shadow`                                                                                                                    |
| `--c-collapse-content-background-color`           | `var(--c-sys-color-surface-muted)`             | `background-color`                                                                                                              |
| `--c-collapse-content-font-size`                  | `var(--c-sys-font-size-md)`                    | `font-size`                                                                                                                     |
| `--c-collapse-content-padding-vertical`           | `var(--c-sys-space-4)`                         | `padding`                                                                                                                       |
| `--c-collapse-content-text-color`                 | `var(--c-sys-color-content-primary)`           | `color`                                                                                                                         |
| `--c-collapse-content-text-color-disabled`        | `var(--c-sys-color-content-disabled)`          | `color`                                                                                                                         |
| `--c-collapse-expand-icon`                        | `var(--c-sys-color-content-secondary)`         | `color`                                                                                                                         |
| `--c-collapse-expand-icon-active-transform`       | `rotate(90deg)`                                | `transform`                                                                                                                     |
| `--c-collapse-expand-icon-right-active-transform` | `rotate(-90deg)`                               | `transform`                                                                                                                     |
| `--c-collapse-expand-icon-right-transform`        | `rotate(0deg)`                                 | `transform`                                                                                                                     |
| `--c-collapse-expand-icon-size`                   | `14px`                                         | `font-size`                                                                                                                     |
| `--c-collapse-expand-icon-spacing-text`           | `5px`                                          | `gap`                                                                                                                           |
| `--c-collapse-expand-icon-transform`              | `rotate(0deg)`                                 | `transform`                                                                                                                     |
| `--c-collapse-color-focus`                        | `currentColor`                                 | Component styling                                                                                                               |
| `--c-collapse-focus-offset`                       | `-2px`                                         | Component styling                                                                                                               |
| `--c-collapse-focus-width`                        | `2px`                                          | Component styling                                                                                                               |
| `--c-collapse-item-border-color`                  | `var(--c-sys-color-border-default)`            | `border-bottom`                                                                                                                 |
| `--c-collapse-item-border-width`                  | `var(--c-sys-border-width)`                    | `border-bottom`                                                                                                                 |
| `--c-collapse-item-margin-top`                    | `var(--c-sys-space-4)`                         | `margin-top`                                                                                                                    |
| `--c-collapse-line-height`                        | `1.5715`                                       | `line-height`                                                                                                                   |
| `--c-collapse-motion-duration`                    | `var(--c-sys-motion-duration-standard)`        | `transition`                                                                                                                    |
| `--c-collapse-motion-easing`                      | `var(--c-transition-timing-function-standard)` | `transition`                                                                                                                    |
| `--c-collapse-title-background-color`             | `var(--c-sys-color-surface-default)`           | `background`, `background-color`                                                                                                |
| `--c-collapse-title-background-color-active`      | `var(--c-sys-color-surface-default)`           | `background-color`                                                                                                              |
| `--c-collapse-title-background-color-disabled`    | `var(--c-sys-color-surface-default)`           | `background-color`                                                                                                              |
| `--c-collapse-title-font-size`                    | `var(--c-sys-font-size-md)`                    | `font-size`                                                                                                                     |
| `--c-collapse-title-font-weight-active`           | `var(--c-sys-font-weight-medium)`              | `font-weight`                                                                                                                   |
| `--c-collapse-title-line-height`                  | `24px`                                         | `line-height`                                                                                                                   |
| `--c-collapse-title-padding-horizontal`           | `var(--c-sys-space-6)`                         | `padding`                                                                                                                       |
| `--c-collapse-title-padding-vertical`             | `var(--c-sys-space-4)`                         | `padding`                                                                                                                       |
| `--c-collapse-title-text-color`                   | `var(--c-sys-color-content-primary)`           | `color`                                                                                                                         |
| `--c-collapse-title-text-color-disabled`          | `var(--c-sys-color-content-disabled)`          | `color`                                                                                                                         |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-collapse-border-color: var(--c-sys-surface-card-border-color);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Colors

Collapse public color variables default to system semantics consistently in Cedar and Maple:

| Variable                                       | Default semantic value                 |
| ---------------------------------------------- | -------------------------------------- |
| `--c-collapse-border-color`                    | `--c-sys-color-border-default`         |
| `--c-collapse-title-background-color`          | `--c-sys-color-surface-default`        |
| `--c-collapse-title-background-color-active`   | `--c-sys-color-surface-default`        |
| `--c-collapse-title-background-color-disabled` | `--c-sys-color-surface-default`        |
| `--c-collapse-title-text-color`                | `--c-sys-color-content-primary`        |
| `--c-collapse-title-text-color-disabled`       | `--c-sys-color-content-disabled`       |
| `--c-collapse-content-text-color`              | `--c-sys-color-content-primary`        |
| `--c-collapse-content-text-color-disabled`     | `--c-sys-color-content-disabled`       |
| `--c-collapse-content-background-color`        | `--c-sys-color-surface-muted`          |
| `--c-collapse-expand-icon`                     | `var(--c-sys-color-content-secondary)` |
| `--c-collapse-item-border-color`               | `--c-sys-color-border-default`         |

#### Reduced motion

Built-in CSS transitions follow `prefers-reduced-motion: reduce`. Removing transitions does not change final visibility, selected/expanded state or event semantics. Applications control custom animations inside slots.
