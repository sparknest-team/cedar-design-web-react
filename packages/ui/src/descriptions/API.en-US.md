## API

Import `Descriptions`, `DescriptionsItem`, and their types from `@cedar-design/ui-react/descriptions`, and the stylesheet from `@cedar-design/ui-react/descriptions/style`.

### Descriptions Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `data` | Array of records containing `label`, `value`, and optional `span`; alternatively supply `DescriptionsItem` children. | `readonly DescriptionsData[]` | `[]` |
| `column` | Fixed column count or responsive breakpoint object; responsive counts use the owning document’s viewport. | `number \| ResponsiveValue` | `3` |
| `layout` | Arrangement of labels and values. | `'horizontal' \| 'vertical' \| 'inline-horizontal' \| 'inline-vertical' \| 'inline-auto'` | `'horizontal'` |
| `tableLayout` | CSS `table-layout` mode of the description table. | `'auto' \| 'fixed'` | `'auto'` |
| `align` | Aligns labels and values together or independently. | `'left' \| 'right' \| 'center' \| { label?: 'left' \| 'right' \| 'center'; value?: 'left' \| 'right' \| 'center' }` | `'left'` |
| `size` | Density size of the description table. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `bordered` | Renders cell borders around labels and values. | `boolean` | `false` |
| `labelStyle` | Inline style applied to label cells. | `CSSProperties` | - |
| `valueStyle` | Inline style applied to value cells. | `CSSProperties` | - |
| `aria-label` | Native accessible label naming the description table. | `string` | - |
| `aria-labelledby` | Element ID reference naming the description table. | `string` | - |
| `ariaLabel` | CamelCase alias for `aria-label`. | `string` | - |

### Descriptions Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Optional heading rendered above the description table and linked as its accessible name. |
| `children` | `ReactNode` | `DescriptionsItem` (`Descriptions.DescriptionsItem`) children. |
| `renderLabel` | `(scope: { index: number; data: DescriptionsData; label: ReactNode \| (() => ReactNode) }) => ReactNode` | Custom renderer for record labels when `data` is used. |
| `renderValue` | `(scope: { index: number; data: DescriptionsData; value: ReactNode \| (() => ReactNode) }) => ReactNode` | Custom renderer for record values when `data` is used. |

### Descriptions Methods

`ref` (`DescriptionsInstance`, `HTMLDivElement`) points to the root `div` element.

### DescriptionsItem Props

Use `DescriptionsItem` or `Descriptions.DescriptionsItem` to declare items as JSX children.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `span` | Number of columns spanned by this item (positive integer). | `number` | `1` |

### DescriptionsItem Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `label` | `ReactNode \| (() => ReactNode)` | Item label node or render function. |
| `children` | `ReactNode` | Item value content. |

## Types

```ts
import {
  DescriptionsItem,
  Descriptions,
  type DescriptionsAlign,
  type DescriptionsData,
  type DescriptionsInstance,
  type DescriptionsItemInstance,
  type DescriptionsItemProps,
  type DescriptionsItemSlots,
  type DescriptionsLayout,
  type DescriptionsProps,
  type DescriptionsSlotProps,
  type DescriptionsSlots,
} from '@cedar-design/ui-react'
```

```ts
export type DescriptionsLayout = (typeof layouts)[number]
export type DescriptionsAlign = Align | {label?: Align
export type DescriptionsInstance = HTMLDivElement
export type DescriptionsItemInstance = null
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                                  | Default / condition                      | Affected styles                                |
| --------------------------------------------------------- | ---------------------------------------- | ---------------------------------------------- |
| `--c-descriptions-border-background-color-label`          | `var(--c-sys-color-surface-muted)`                  | `background-color`                             |
| `--c-descriptions-border-color`                           | `var(--c-color-neutral-3)`               | `border`, `border-bottom`, `border-inline-end` |
| `--c-descriptions-border-item-size-lg-padding-horizontal` | `var(--c-sys-space-7)`                   | `padding`, `padding-inline-end`                |
| `--c-descriptions-border-item-size-lg-padding-vertical`   | `9px`                                    | `padding`                                      |
| `--c-descriptions-border-item-size-md-padding-horizontal` | `var(--c-sys-space-7)`                   | `padding`, `padding-inline-end`                |
| `--c-descriptions-border-item-size-md-padding-vertical`   | `5px`                                    | `padding`                                      |
| `--c-descriptions-border-item-size-sm-padding-horizontal` | `var(--c-sys-space-7)`                   | `padding`, `padding-inline-end`                |
| `--c-descriptions-border-item-size-sm-padding-vertical`   | `3px`                                    | `padding`                                      |
| `--c-descriptions-border-item-size-xl-padding-horizontal` | `var(--c-sys-space-7)`                   | `padding`, `padding-inline-end`                |
| `--c-descriptions-border-item-size-xl-padding-vertical`   | `var(--c-sys-space-5)`                   | `padding`                                      |
| `--c-descriptions-border-item-size-xs-padding-horizontal` | `var(--c-sys-space-7)`                   | `padding`, `padding-inline-end`                |
| `--c-descriptions-border-item-size-xs-padding-vertical`   | `3px`                                    | `padding`                                      |
| `--c-descriptions-border-radius`                          | `var(--c-sys-surface-card-border-radius)`       | `border-radius`                                |
| `--c-descriptions-border-style`                           | `solid`                                  | `border`, `border-bottom`, `border-inline-end` |
| `--c-descriptions-border-width`                           | `var(--c-sys-surface-card-border-width)` | `border`, `border-bottom`, `border-inline-end` |
| `--c-descriptions-box-shadow`                             | `var(--c-sys-surface-card-shadow)`       | `box-shadow`                                   |
| `--c-descriptions-font-size-title`                        | `var(--c-font-size-title-1)`             | `font-size`                                    |
| `--c-descriptions-font-weight-text-label`                 | `var(--c-sys-font-weight-medium)`        | `font-weight`                                  |
| `--c-descriptions-font-weight-text-value`                 | `var(--c-sys-font-weight-regular)`       | `font-weight`                                  |
| `--c-descriptions-font-weight-title`                      | `var(--c-sys-font-weight-medium)`        | `font-weight`                                  |
| `--c-descriptions-inline-vertical-padding-extra`          | `5px`                                    | `padding`                                      |
| `--c-descriptions-item-label-inline-margin-bottom`        | `var(--c-sys-space-1)`                   | `margin-bottom`                                |
| `--c-descriptions-item-label-inline-margin-right`         | `var(--c-sys-space-2)`                   | `margin-inline-end`                            |
| `--c-descriptions-item-label-padding-horizontal`          | `var(--c-sys-space-2)`                   | `padding`                                      |
| `--c-descriptions-item-size-lg-spacing-bottom`            | `var(--c-sys-space-5)`                   | `padding-bottom`                               |
| `--c-descriptions-item-size-md-spacing-bottom`            | `var(--c-sys-space-4)`                   | `padding`, `padding-bottom`                    |
| `--c-descriptions-item-size-sm-spacing-bottom`            | `var(--c-sys-space-2)`                   | `padding-bottom`                               |
| `--c-descriptions-item-size-xl-spacing-bottom`            | `var(--c-sys-space-6)`                   | `padding-bottom`                               |
| `--c-descriptions-item-size-xs-spacing-bottom`            | `var(--c-sys-space-1)`                   | `padding-bottom`                               |
| `--c-descriptions-size-lg-font-size-text`                 | `var(--c-sys-font-size-md)`              | `font-size`                                    |
| `--c-descriptions-size-lg-title-margin-bottom`            | `var(--c-sys-space-7)`                   | `margin-bottom`                                |
| `--c-descriptions-size-md-font-size-text`                 | `var(--c-sys-font-size-md)`              | `font-size`                                    |
| `--c-descriptions-size-md-title-margin-bottom`            | `var(--c-sys-space-6)`                   | `margin-bottom`                                |
| `--c-descriptions-size-sm-font-size-text`                 | `var(--c-sys-font-size-md)`              | `font-size`                                    |
| `--c-descriptions-size-sm-title-margin-bottom`            | `var(--c-sys-space-4)`                   | `margin-bottom`                                |
| `--c-descriptions-size-xl-font-size-text`                 | `var(--c-sys-font-size-md)`              | `font-size`                                    |
| `--c-descriptions-size-xl-title-margin-bottom`            | `var(--c-sys-space-7)`                   | `margin-bottom`                                |
| `--c-descriptions-size-xs-font-size-text`                 | `var(--c-sys-font-size-xs)`              | `font-size`                                    |
| `--c-descriptions-size-xs-title-margin-bottom`            | `var(--c-sys-space-3)`                   | `margin-bottom`                                |
| `--c-descriptions-text-color-label`                       | `var(--c-sys-color-content-tertiary)`                  | `color`                                        |
| `--c-descriptions-text-color-value`                       | `var(--c-sys-color-content-primary)`                  | `color`                                        |
| `--c-descriptions-title-color`                            | `var(--c-sys-color-content-primary)`                  | `color`                                        |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-descriptions-border-color: var(--c-color-neutral-3);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
