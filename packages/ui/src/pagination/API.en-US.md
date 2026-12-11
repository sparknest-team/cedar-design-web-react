## Pagination API

Import `Pagination` from `@cedar-design/ui-react/pagination` and its stylesheet from `@cedar-design/ui-react/pagination/style`.

### Page and Page Size

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `total` | `number` | `-` | Total record count (required, nonnegative safe integer). |
| `modelValue` | `number` | `-` | Controlled current page number, starting at `1`. Manage page updates with `onModelValueChange` or `onChange`. |
| `defaultValue` | `number` | `1` | Initial uncontrolled page number, starting at `1`. |
| `pageSize` | `number` | `-` | Controlled number of records per page (positive safe integer). |
| `defaultPageSize` | `number` | `10` | Initial uncontrolled number of records per page. |
| `autoAdjust` | `boolean` | `true` | Keeps the first visible record in range when the page size changes and clamps the current page when records are removed. When resizing and jumping in the same batch, the jump uses the page size already accepted at that point. |
| `disabled` | `boolean` | `false` | Disables user interaction across pagination controls. |
| `hideOnSinglePage` | `boolean` | `false` | Hides the pagination navigation when there is at most one page. |

### Layout and Controls

Pressing `Enter` or leaving the jump field submits an edit. When the layout temporarily removes the jump field, unsubmitted text is preserved until the current page changes. If a focused ellipsis button disappears after a jump, focus moves to the accepted current page.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `simple` | `boolean` | `false` | Explicitly enables the simplified pagination layout. |
| `responsive` | `boolean` | `true` | Automatically switches to the simplified layout based on container width. |
| `compactBreakpoint` | `number` | `480` | Container width breakpoint in pixels for responsive compact mode. |
| `showTotal` | `boolean` | `false` | Displays the total record count. |
| `showJumper` | `boolean` | `false` | Displays the page jump input field. |
| `showPageSize` | `boolean` | `false` | Displays the page-size picker. |
| `pageSizeOptions` | `readonly number[]` | `[10, 20, 30, 40, 50]` | Available page sizes in the picker (non-empty array of positive safe integers). |
| `pageSizeProps` | `PaginationPageSizeProps` | `-` | Additional options forwarded to the page-size picker. |
| `showMore` | `boolean` | `false` | Shows the additional-pages ellipsis indicator. |
| `baseSize` | `number` | `6` | Base page window size before collapsing into ellipsis (`1`–`201`). |
| `bufferSize` | `number` | `2` | Number of sibling pages displayed on each side of the current page (`0`–`100`). |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Size of the pagination controls. |
| `elevation` | `boolean \| number` | `false` | Button shadow elevation; `true` selects level 2. |
| `pageItemStyle` | `CSSProperties` | `-` | Custom inline style applied to page items. |
| `activePageItemStyle` | `CSSProperties` | `-` | Custom inline style applied to the active page item. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderTotal` | `(scope: { total: number }) => ReactNode` | Customizes the total count display. |
| `renderPageItem` | `(scope: { page: number }) => ReactNode` | Customizes numbered page items. |
| `renderPageItemStep` | `(scope: { type: 'previous' \| 'next' }) => ReactNode` | Customizes previous and next step controls; receives `type` as `'previous'` or `'next'`. |
| `renderPageItemEllipsis` | `() => ReactNode` | Customizes ellipsis item content. |
| `jumperPrepend` | `ReactNode` | Content rendered before the jump input field in the full layout. |
| `jumperAppend` | `ReactNode` | Content rendered after the jump input field in the full layout. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onModelValueChange` | `(page: number) => void` | Called when the page changes or automatically adjusts; invoked before `onChange`. |
| `onChange` | `(page: number) => void` | Called after `onModelValueChange` when the current page changes or automatically adjusts. |
| `onPageSizeUpdate` | `(size: number) => void` | Called when another page size is selected; invoked before `onPageSizeChange`. |
| `onPageSizeChange` | `(size: number) => void` | Called after `onPageSizeUpdate` when the page size changes. |

### Ref

`ref` (`PaginationInstance`) points to the root `HTMLElement` of the pagination navigation.
