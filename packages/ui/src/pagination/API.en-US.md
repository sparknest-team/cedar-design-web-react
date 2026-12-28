## API

Import `Pagination` from `@cedar-design/ui-react/pagination` and its stylesheet from `@cedar-design/ui-react/pagination/style`.

### Pagination Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `total` | Total record count (required, nonnegative safe integer). | `number` | `-` |
| `modelValue` | Controlled current page number, starting at `1`. Manage page updates with `onModelValueChange` or `onChange`. | `number` | `-` |
| `defaultValue` | Initial uncontrolled page number, starting at `1`. | `number` | `1` |
| `pageSize` | Controlled number of records per page (positive safe integer). | `number` | `-` |
| `defaultPageSize` | Initial uncontrolled number of records per page. | `number` | `10` |
| `autoAdjust` | Keeps the first visible record in range when the page size changes and clamps the current page when records are removed. When resizing and jumping in the same batch, the jump uses the page size already accepted at that point. | `boolean` | `true` |
| `disabled` | Disables user interaction across pagination controls. | `boolean` | `false` |
| `hideOnSinglePage` | Hides the pagination navigation when there is at most one page. | `boolean` | `false` |

Pressing `Enter` or leaving the jump field submits an edit. When the layout temporarily removes the jump field, unsubmitted text is preserved until the current page changes. If a focused ellipsis button disappears after a jump, focus moves to the accepted current page.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `simple` | Explicitly enables the simplified pagination layout. | `boolean` | `false` |
| `responsive` | Automatically switches to the simplified layout based on container width. | `boolean` | `true` |
| `compactBreakpoint` | Container width breakpoint in pixels for responsive compact mode. | `number` | `480` |
| `showTotal` | Displays the total record count. | `boolean` | `false` |
| `showJumper` | Displays the page jump input field. | `boolean` | `false` |
| `showPageSize` | Displays the page-size picker. | `boolean` | `false` |
| `pageSizeOptions` | Available page sizes in the picker (non-empty array of positive safe integers). | `readonly number[]` | `[10, 20, 30, 40, 50]` |
| `pageSizeProps` | Additional options forwarded to the page-size picker. | `PaginationPageSizeProps` | `-` |
| `showMore` | Shows the additional-pages ellipsis indicator. | `boolean` | `false` |
| `baseSize` | Base page window size before collapsing into ellipsis (`1`–`201`). | `number` | `6` |
| `bufferSize` | Number of sibling pages displayed on each side of the current page (`0`–`100`). | `number` | `2` |
| `size` | Size of the pagination controls. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `elevation` | Button shadow elevation; `true` selects level 2. | `boolean \| number` | `false` |
| `pageItemStyle` | Custom inline style applied to page items. | `CSSProperties` | `-` |
| `activePageItemStyle` | Custom inline style applied to the active page item. | `CSSProperties` | `-` |

### Pagination Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderTotal` | `(scope: { total: number }) => ReactNode` | Customizes the total count display. |
| `renderPageItem` | `(scope: { page: number }) => ReactNode` | Customizes numbered page items. |
| `renderPageItemStep` | `(scope: { type: 'previous' \| 'next' }) => ReactNode` | Customizes previous and next step controls; receives `type` as `'previous'` or `'next'`. |
| `renderPageItemEllipsis` | `() => ReactNode` | Customizes ellipsis item content. |
| `jumperPrepend` | `ReactNode` | Content rendered before the jump input field in the full layout. |
| `jumperAppend` | `ReactNode` | Content rendered after the jump input field in the full layout. |

### Pagination Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onModelValueChange` | `(page: number) => void` | Called when the page changes or automatically adjusts; invoked before `onChange`. |
| `onChange` | `(page: number) => void` | Called after `onModelValueChange` when the current page changes or automatically adjusts. |
| `onPageSizeUpdate` | `(size: number) => void` | Called when another page size is selected; invoked before `onPageSizeChange`. |
| `onPageSizeChange` | `(size: number) => void` | Called after `onPageSizeUpdate` when the page size changes. |

### Pagination Methods

`ref` (`PaginationInstance`) points to the root `HTMLElement` of the pagination navigation.

## Types

```ts
import {
  Pagination,
  type PaginationInstance,
  type PaginationPageSizeProps,
  type PaginationProps,
} from '@cedar-design/ui-react'
```

```ts
export type PaginationInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                   | Default / condition                 | Affected styles                     |
| ------------------------------------------ | ----------------------------------- | ----------------------------------- |
| `--c-pagination-background-color-active`   | `var(--c-sys-color-state-selected)` | `background`                        |
| `--c-pagination-color-active`              | `var(--c-sys-color-content-accent)` | `color`                             |
| `--c-pagination-background-color-disabled` | `var(--c-sys-color-surface-muted)`             | `background`                        |
| `--c-pagination-color-disabled`            | `var(--c-sys-color-content-decorative)`             | `color`                             |
| `--c-pagination-color-focus`               | `var(--c-sys-color-accent)`         | Component styling                   |
| `--c-pagination-focus-offset`              | `1px`                               | Component styling                   |
| `--c-pagination-focus-space`               | `4px`                               | `padding`                           |
| `--c-pagination-focus-width`               | `2px`                               | Component styling                   |
| `--c-pagination-font-size`                 | `var(--c-sys-font-size-md)`         | `font-size`                         |
| `--c-pagination-gap`                       | `var(--c-sys-space-5)`              | `gap`                               |
| `--c-pagination-background-color-hover`    | `var(--c-sys-color-surface-muted)`             | `background`                        |
| `--c-pagination-icon-size`                 | `16px`                              | `height`, `width`                   |
| `--c-pagination-input-width`               | `32px`                              | `width`                             |
| `--c-pagination-item-background-color`     | `transparent`                       | `background`                        |
| `--c-pagination-item-border-color`         | `transparent`                       | `border`                            |
| `--c-pagination-item-border-radius`        | `var(--c-sys-control-border-radius)`       | `border-radius`                     |
| `--c-pagination-item-border-width`         | `var(--c-sys-control-border-width)` | `border`                            |
| `--c-pagination-item-gap`                  | `var(--c-sys-space-2)`              | `gap`, `padding-inline-start`       |
| `--c-pagination-item-padding`              | `var(--c-sys-space-4)`              | `padding`                           |
| `--c-pagination-select-width`              | `max-content`                       | `width`                             |
| `--c-pagination-size-lg`                   | `44px`                              | `height`, `min-height`, `min-width` |
| `--c-pagination-size-md`                   | `36px`                              | `height`, `min-height`, `min-width` |
| `--c-pagination-size-sm`                   | `28px`                              | `height`, `min-height`, `min-width` |
| `--c-pagination-size-xl`                   | `52px`                              | `height`, `min-height`, `min-width` |
| `--c-pagination-size-xs`                   | `24px`                              | `height`, `min-height`, `min-width` |
| `--c-pagination-text-color`                | `var(--c-sys-color-content-primary)`             | `color`                             |
| `--c-pagination-touch-size`                | `44px`                              | `height`, `min-height`              |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-pagination-background-color-active: var(--c-sys-color-state-selected);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
