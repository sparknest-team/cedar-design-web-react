## API

Import `Transfer` and public types (`TransferProps`, `TransferInstance`, `TransferItem`, `TransferTargetItem`, `TransferValue`, `TransferFixed`, `TransferFilter`, `TransferTargetAction`, `TransferTargetOperation`) from `@cedar-design/ui-react/transfer`. Load `@cedar-design/ui-react/transfer/style` for on-demand styles.

The root container accepts native `HTMLAttributes<HTMLDivElement>` attributes (excluding `onChange`, `defaultValue`, `title`, and `children`).

### Transfer Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `data` | Local source records or an async options loader `(query, { signal })`. | `readonly TransferItem[] \| OptionsLoader<TransferItem>` | `-` |
| `value` | Controlled target item array. | `TransferTargetItem[] \| null` | `-` |
| `defaultValue` | Initial target item array in uncontrolled mode. | `TransferTargetItem[]` | `[]` |
| `disabled` | Disable editing (inherits from form context when omitted). | `boolean` | `-` |
| `readOnly` | Keep the field read-only (inherits from form context when omitted). | `boolean` | `-` |
| `readPretty` | Render the field as a read-only summary view (inherits from form context when omitted). | `boolean` | `-` |
| `showSelected` | Keep selected items visible in the source panel; when `false`, selected items move out of the source list. | `boolean` | `true` |
| `showSelectAll` | Display the select-all checkbox in the source panel header. | `boolean` | `true` |
| `sourceTitle` | Custom title for the source panel, taking precedence over `title[0]`. | `string` | `-` |
| `targetTitle` | Custom title for the target panel, taking precedence over `title[1]`. | `string` | `-` |
| `title` | Panel titles `[sourceTitle, targetTitle]` (falls back to localized defaults when unset). | `readonly string[]` | `['全选', '已选']` |
| `clearText` | Label for the target panel clear button; pass `""` to render an icon-only clear button. | `string` | `-` |
| `showSearch` | Enable search inputs on both source and target panels. | `boolean` | `false` |
| `sourceFilterable` | Enable search on the source panel individually. | `boolean` | `false` |
| `targetFilterable` | Enable search on the target panel individually. | `boolean` | `false` |
| `filter` | Custom item predicate `(search: string, item: TransferItem, type: 'source' \| 'target') => boolean`. | `TransferFilter` | `-` |
| `sourceFilterPlaceholder` | Placeholder text for the source search input. | `string` | `-` |
| `targetFilterPlaceholder` | Placeholder text for the target search input. | `string` | `-` |
| `sourceSearchProps` | Native input props forwarded to the source search input. | `InputHTMLAttributes<HTMLInputElement>` | `-` |
| `targetSearchProps` | Native input props forwarded to the target search input. | `InputHTMLAttributes<HTMLInputElement>` | `-` |
| `virtualScroll` | Enable virtual scrolling for panels (the target panel renders a draggable list when `targetDraggable` is enabled). | `boolean` | `false` |
| `targetDraggable` | Enable drag-and-drop reordering in the target list while preserving items outside the active filter. | `boolean` | `false` |
| `targetOperation` | Target row operation mode: `'remove'` renders a remove button, while `'menu'` renders an action menu with rename, freeze left/right, unfreeze, custom actions, and remove (`TransferTargetOperation`). | `'remove' \| 'menu'` | `'remove'` |
| `targetActions` | Custom menu actions appended when `targetOperation="menu"`. | `readonly TransferTargetAction[]` | `[]` |
| `editMode` | Field editing mode; in popup modes (`'click'` or `'dblclick'`), source and target list operations update the same popup draft, and drafts stay in the popup until confirmation. | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled popup visibility in popup editing modes. | `boolean` | `-` |
| `defaultOpen` | Initial popup visibility in uncontrolled popup editing modes. | `boolean` | `false` |
| `popupContainer` | Popup mounting container, or `false` for inline mounting. | `string \| HTMLElement \| false` | `-` |
| `beforeCommit` | Guarded confirmation hook receiving `{ value, previousValue }`, `done`, and `{ signal, event }`. | `CommitGuard<TransferTargetItem[] \| null>` | `-` |
| `placeholder` | Placeholder text shown on the field editor reference when empty. | `string` | `-` |
| `openTriggerTarget` | Trigger target that opens the popup editor. | `'field' \| 'icon'` | `'field'` |
| `emptyValues` | Custom empty-value set for read view and form integration. | `readonly unknown[]` | `-` |
| `emptyText` | Fallback text displayed when the selection is empty in read or popup trigger view. | `string` | `'-'` |
| `clearable` | Show a clear action inside the popup editor. | `boolean` | `false` |
| `emptyValue` | Target value produced when clearing in popup editing (defaults to `[]`). | `TransferTargetItem[] \| null \| (() => TransferTargetItem[] \| null)` | `-` |

### Transfer Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderSource` | `(scope: { data: TransferItem[]; selectedKeys: TransferValue[]; onSelect(keys: TransferValue[]): void }) => ReactNode` | Customize the source panel body. |
| `renderTarget` | `(scope: { data: TransferItem[]; selectedKeys: TransferValue[]; onSelect(keys: TransferValue[]): void }) => ReactNode` | Customize the target panel body. |
| `renderSourceTitle` | `(scope: { countTotal: number; countSelected: number; searchValue: string; checked: boolean; indeterminate: boolean; onSelectAllChange(checked: boolean): void; onClear(): void }) => ReactNode` | Customize the source panel header. |
| `renderTargetTitle` | `(scope: { countTotal: number; countSelected: number; searchValue: string; checked: boolean; indeterminate: boolean; onSelectAllChange(checked: boolean): void; onClear(): void }) => ReactNode` | Customize the target panel header. |
| `renderItem` | `(scope: { value: TransferValue; label: string; item: TransferItem }) => ReactNode` | Customize individual item row labels. |
| `renderRead` | `(value: TransferTargetItem[] \| null, text: string) => ReactNode` | Customize the `readPretty` presentation view. |

### Transfer Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: TransferTargetItem[] \| null) => void` | Reports the target value first on direct edits or accepted popup confirmation (drafts stay in the popup until confirmation). If `onValueChange` starts another selection synchronously, the stale `onChange` is skipped and `onChange` reports the newer target. |
| `onChange` | `(value: TransferTargetItem[] \| null) => void` | Reports the target value in order after `onValueChange`. |
| `onSearch` | `(query: string, side: 'source' \| 'target') => void` | Fired when the search query changes on either `'source'` or `'target'` panel. |
| `onLoadError` | `(error: unknown) => void` | Reports asynchronous source loader errors. |
| `onTargetAction` | `(key: string, item: TransferItem) => void` | Fired when a custom action from `targetActions` is selected in the target menu. |
| `onRename` | `(value: TransferValue, label: string) => void` | Fired when a target item is renamed via the target menu dialog. |
| `onOpenChange` | `(open: boolean) => void` | Fired when popup editor visibility changes are requested. |

### Transfer Methods

Access `TransferInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `refresh` | `() => Promise<void>` | Reload remote source data from the current instance using the active source search query. |

### TransferTargetItem Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Unique item identifier (`TransferValue`). | `string \| number` | `-` |
| `label` | Optional overridden display name (such as a renamed label). | `string` | `-` |
| `fixed` | Fixed position slot (`TransferFixed`), pinning the item to the leading or trailing group. | `'left' \| 'right'` | `-` |

### TransferItem Props

`TransferItem` extends `TransferTargetItem` with a required `label` and additional source item fields:

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `label` | Display label of the item. | `string` | `-` |
| `disabled` | Disable selecting, moving, or operating on the item. | `boolean` | `false` |
| `required` | Prevent unchecking or removing the item from the target selection. | `boolean` | `false` |
| `group` | Optional group heading rendered in the source list. | `string` | `-` |
| `tip` | Tooltip content rendered on an info icon next to the item label. | `string \| (() => ReactNode)` | `-` |

### TransferTargetAction Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `key` | Action key passed to `onTargetAction`. | `string` | `-` |
| `label` | Menu item label. | `string` | `-` |
| `danger` | Style the menu item as a destructive action. | `boolean` | `false` |
| `disabled` | Disable the action statically or per item. | `boolean \| ((item: TransferItem) => boolean)` | `false` |

## Types

```ts
import {
  Transfer,
  type TransferFilter,
  type TransferFixed,
  type TransferInstance,
  type TransferItem,
  type TransferProps,
  type TransferTargetAction,
  type TransferTargetItem,
  type TransferTargetOperation,
  type TransferValue,
} from '@cedar-design/ui-react'
```

```ts
export type TransferValue = string | number
export type TransferFixed = "left" | "right"
export type TransferTargetOperation = "remove" | "menu"
export type TransferFilter = (search:string,item:TransferItem,type:TransferSide)=>boolean
```

## Reading direction and keyboard interaction

`Transfer` maintains target selection directly through source-panel checkboxes. The source candidate panel sits at inline-start and the selected target panel sits at inline-end—under RTL, candidates appear on the right and selected items appear on the left. Panel headings, search inputs, clear/action spacing, and joined border radii adapt to reading direction automatically.

Switching reading direction never alters `value` (or uncontrolled selection state), target item order, active search queries, or frozen item state. Vertical drag-and-drop reordering (`targetDraggable`) retains its vertical ordering semantics. Remove controls and target action menus (`targetOperation`) are keyboard-accessible, while `required` and `disabled` items cannot be removed. Frozen `fixed: 'left' | 'right'` values keep their leading/trailing business-group semantics rather than swapping when reading direction changes.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                                 | Default / condition                          | Affected styles                            |
| -------------------------------------------------------- | -------------------------------------------- | ------------------------------------------ |
| `--c-transfer-border-color`                              | `var(--c-color-neutral-3)`                   | `border`                                   |
| `--c-transfer-border-radius`                             | `var(--c-sys-radius-sm)`                     | `border-radius`                            |
| `--c-transfer-border-width`                              | `var(--c-sys-border-width)`                  | `border`, `margin-inline-start`            |
| `--c-transfer-checkbox-padding-left`                     | `var(--c-sys-space-3)`                       | `padding-inline-start`                     |
| `--c-transfer-clear-text-color`                          | `var(--c-sys-color-content-brand)`           | `color`                                    |
| `--c-transfer-draggable-list-padding-vertical`           | `var(--c-sys-space-4)`                       | `padding`                                  |
| `--c-transfer-footer-height`                             | `var(--c-size-10)`                           | `height`                                   |
| `--c-transfer-footer-padding-horizontal`                 | `var(--c-sys-space-4)`                       | `inset-inline-end`, `padding`              |
| `--c-transfer-group-title-font-weight`                   | `var(--c-sys-font-weight-medium)`            | `font-weight`                              |
| `--c-transfer-group-title-height`                        | `var(--c-size-9)`                            | `height`                                   |
| `--c-transfer-group-title-line-height`                   | `var(--c-size-7)`                            | `line-height`                              |
| `--c-transfer-group-title-padding-top`                   | `var(--c-sys-space-4)`                       | `padding`                                  |
| `--c-transfer-header-background-color`                   | `var(--c-sys-color-surface-muted)`                      | `background-color`                         |
| `--c-transfer-header-count-margin-right`                 | `var(--c-sys-space-1)`                       | `margin-inline-end`                        |
| `--c-transfer-header-flex-basis`                         | `var(--c-size-11)`                           | `flex`                                     |
| `--c-transfer-header-font-size`                          | `var(--c-sys-font-size-md)`                  | `font-size`                                |
| `--c-transfer-header-font-weight`                        | `var(--c-sys-font-weight-medium)`            | `font-weight`                              |
| `--c-transfer-header-selected-count-margin-left`         | `var(--c-sys-space-4)`                       | `margin-inline-start`                      |
| `--c-transfer-header-text-color`                         | `var(--c-sys-color-content-primary)`                      | `color`                                    |
| `--c-transfer-header-title-margin-right`                 | `var(--c-sys-space-4)`                       | `margin-inline-end`                        |
| `--c-transfer-header-unit-font-size`                     | `var(--c-sys-font-size-xs)`                  | `font-size`                                |
| `--c-transfer-header-unit-text-color`                    | `var(--c-sys-color-content-tertiary)`                      | `color`                                    |
| `--c-transfer-height`                                    | `400px`                                      | `height`                                   |
| `--c-transfer-icon-background-color`                     | `var(--c-sys-color-fill-default)`                      | `background-color`                         |
| `--c-transfer-icon-color`                                | `var(--c-sys-color-content-secondary)`                      | `color`                                    |
| `--c-transfer-icon-font-size`                            | `var(--c-sys-font-size-xs)`                  | `font-size`                                |
| `--c-transfer-item-background-color`                     | `transparent`                                | `background-color`                         |
| `--c-transfer-item-background-color-disabled`            | `transparent`                                | `background-color`                         |
| `--c-transfer-item-background-color-hover`               | `var(--c-sys-color-fill-subtle)`                      | `background-color`                         |
| `--c-transfer-item-drag-handle-margin-right`             | `var(--c-sys-space-4)`                       | `margin-inline-end`                        |
| `--c-transfer-item-draggable-background-color-blink`     | `var(--c-sys-color-state-selected)`          | `background-color`                         |
| `--c-transfer-item-draggable-background-color-dragging`  | `var(--c-sys-color-surface-muted)`                      | `background-color`                         |
| `--c-transfer-item-draggable-gap-background-color`       | `var(--c-primary-6)`                         | `background-color`                         |
| `--c-transfer-item-draggable-gap-height`                 | `var(--c-sys-space-1)`                       | `border-radius`, `bottom`, `height`, `top` |
| `--c-transfer-item-draggable-text-color-dragging`        | `var(--c-sys-color-content-decorative)`                      | `color`                                    |
| `--c-transfer-item-font-size`                            | `var(--c-sys-font-size-md)`                  | `font-size`                                |
| `--c-transfer-item-height`                               | `var(--c-size-9)`                            | `height`, `line-height`                    |
| `--c-transfer-item-padding-horizontal`                   | `var(--c-spacing-5)`                         | `padding`                                  |
| `--c-transfer-item-text-color`                           | `var(--c-sys-color-content-primary)`                      | `color`                                    |
| `--c-transfer-item-text-color-disabled`                  | `var(--c-sys-color-content-decorative)`                      | `color`                                    |
| `--c-transfer-item-text-color-hover`                     | `var(--c-sys-color-content-primary)`                      | `color`                                    |
| `--c-transfer-item-tip-margin-left`                      | `var(--c-sys-space-4)`                       | `margin-inline-start`                      |
| `--c-transfer-operation-buttons-gap`                     | `var(--c-sys-space-5)`                       | `margin-top`                               |
| `--c-transfer-operation-menu-button-border-radius`       | `var(--c-sys-radius-md)`                     | `border-radius`                            |
| `--c-transfer-operation-menu-button-padding-horizontal`  | `var(--c-sys-space-5)`                       | `padding`                                  |
| `--c-transfer-operation-menu-button-padding-vertical`    | `7px`                                        | `padding`                                  |
| `--c-transfer-operation-menu-min-width`                  | `140px`                                      | `min-width`                                |
| `--c-transfer-operation-menu-padding`                    | `var(--c-sys-space-2)`                       | `padding`                                  |
| `--c-transfer-operation-padding-horizontal`              | `var(--c-sys-space-7)`                       | `padding`                                  |
| `--c-transfer-operation-words-button-padding-horizontal` | `var(--c-sys-space-5)`                       | `padding`                                  |
| `--c-transfer-pagination-input-width`                    | `var(--c-size-6)`                            | `width`                                    |
| `--c-transfer-pagination-separator-gap`                  | `var(--c-sys-space-4)`                       | `padding`                                  |
| `--c-transfer-search-padding-bottom`                     | `var(--c-sys-space-2)`                       | `padding-block`                            |
| `--c-transfer-search-padding-left`                       | `var(--c-sys-space-5)`                       | `padding-inline`                           |
| `--c-transfer-search-padding-right`                      | `var(--c-sys-space-5)`                       | `padding-inline`                           |
| `--c-transfer-search-padding-top`                        | `var(--c-sys-space-4)`                       | `padding-block`                            |
| `--c-transfer-title-height`                              | `var(--c-size-10)`                           | `height`, `line-height`                    |
| `--c-transfer-transition-timing-function-linear`         | `var(--c-transition-timing-function-linear)` | `animation-timing-function`                |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-transfer-border-color: var(--c-color-neutral-3);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
