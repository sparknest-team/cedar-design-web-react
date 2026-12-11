## API

Import `Transfer` and public types (`TransferProps`, `TransferInstance`, `TransferItem`, `TransferTargetItem`, `TransferValue`, `TransferFixed`, `TransferFilter`, `TransferTargetAction`, `TransferTargetOperation`) from `@cedar-design/ui-react/transfer`. Load `@cedar-design/ui-react/transfer/style` for on-demand styles.

The root container accepts native `HTMLAttributes<HTMLDivElement>` attributes (excluding `onChange`, `defaultValue`, `title`, and `children`).

### Transfer Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly TransferItem[] \| OptionsLoader<TransferItem>` | `-` | Local source records or an async options loader `(query, { signal })`. |
| `value` | `TransferTargetItem[] \| null` | `-` | Controlled target item array. |
| `defaultValue` | `TransferTargetItem[]` | `[]` | Initial target item array in uncontrolled mode. |
| `disabled` | `boolean` | `-` | Disable editing (inherits from form context when omitted). |
| `readOnly` | `boolean` | `-` | Keep the field read-only (inherits from form context when omitted). |
| `readPretty` | `boolean` | `-` | Render the field as a read-only summary view (inherits from form context when omitted). |
| `showSelected` | `boolean` | `true` | Keep selected items visible in the source panel; when `false`, selected items move out of the source list. |
| `showSelectAll` | `boolean` | `true` | Display the select-all checkbox in the source panel header. |
| `sourceTitle` | `string` | `-` | Custom title for the source panel, taking precedence over `title[0]`. |
| `targetTitle` | `string` | `-` | Custom title for the target panel, taking precedence over `title[1]`. |
| `title` | `readonly string[]` | `['全选', '已选']` | Panel titles `[sourceTitle, targetTitle]` (falls back to localized defaults when unset). |
| `clearText` | `string` | `-` | Label for the target panel clear button; pass `""` to render an icon-only clear button. |
| `showSearch` | `boolean` | `false` | Enable search inputs on both source and target panels. |
| `sourceFilterable` | `boolean` | `false` | Enable search on the source panel individually. |
| `targetFilterable` | `boolean` | `false` | Enable search on the target panel individually. |
| `filter` | `TransferFilter` | `-` | Custom item predicate `(search: string, item: TransferItem, type: 'source' \| 'target') => boolean`. |
| `sourceFilterPlaceholder` | `string` | `-` | Placeholder text for the source search input. |
| `targetFilterPlaceholder` | `string` | `-` | Placeholder text for the target search input. |
| `sourceSearchProps` | `InputHTMLAttributes<HTMLInputElement>` | `-` | Native input props forwarded to the source search input. |
| `targetSearchProps` | `InputHTMLAttributes<HTMLInputElement>` | `-` | Native input props forwarded to the target search input. |
| `virtualScroll` | `boolean` | `false` | Enable virtual scrolling for panels (the target panel renders a draggable list when `targetDraggable` is enabled). |
| `targetDraggable` | `boolean` | `false` | Enable drag-and-drop reordering in the target list while preserving items outside the active filter. |
| `targetOperation` | `'remove' \| 'menu'` | `'remove'` | Target row operation mode: `'remove'` renders a remove button, while `'menu'` renders an action menu with rename, freeze left/right, unfreeze, custom actions, and remove (`TransferTargetOperation`). |
| `targetActions` | `readonly TransferTargetAction[]` | `[]` | Custom menu actions appended when `targetOperation="menu"`. |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Field editing mode; in popup modes (`'click'` or `'dblclick'`), source and target list operations update the same popup draft, and drafts stay in the popup until confirmation. |
| `open` | `boolean` | `-` | Controlled popup visibility in popup editing modes. |
| `defaultOpen` | `boolean` | `false` | Initial popup visibility in uncontrolled popup editing modes. |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | Popup mounting container, or `false` for inline mounting. |
| `beforeCommit` | `CommitGuard<TransferTargetItem[] \| null>` | `-` | Guarded confirmation hook receiving `{ value, previousValue }`, `done`, and `{ signal, event }`. |
| `placeholder` | `string` | `-` | Placeholder text shown on the field editor reference when empty. |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | Trigger target that opens the popup editor. |
| `emptyValues` | `readonly unknown[]` | `-` | Custom empty-value set for read view and form integration. |
| `emptyText` | `string` | `'-'` | Fallback text displayed when the selection is empty in read or popup trigger view. |
| `clearable` | `boolean` | `false` | Show a clear action inside the popup editor. |
| `emptyValue` | `TransferTargetItem[] \| null \| (() => TransferTargetItem[] \| null)` | `-` | Target value produced when clearing in popup editing (defaults to `[]`). |

### Transfer Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderSource` | `(scope: { data: TransferItem[]; selectedKeys: TransferValue[]; onSelect(keys: TransferValue[]): void }) => ReactNode` | Customize the source panel body. |
| `renderTarget` | `(scope: { data: TransferItem[]; selectedKeys: TransferValue[]; onSelect(keys: TransferValue[]): void }) => ReactNode` | Customize the target panel body. |
| `renderSourceTitle` | `(scope: { countTotal: number; countSelected: number; searchValue: string; checked: boolean; indeterminate: boolean; onSelectAllChange(checked: boolean): void; onClear(): void }) => ReactNode` | Customize the source panel header. |
| `renderTargetTitle` | `(scope: { countTotal: number; countSelected: number; searchValue: string; checked: boolean; indeterminate: boolean; onSelectAllChange(checked: boolean): void; onClear(): void }) => ReactNode` | Customize the target panel header. |
| `renderItem` | `(scope: { value: TransferValue; label: string; item: TransferItem }) => ReactNode` | Customize individual item row labels. |
| `renderRead` | `(value: TransferTargetItem[] \| null, text: string) => ReactNode` | Customize the `readPretty` presentation view. |

### Transfer Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: TransferTargetItem[] \| null) => void` | Reports the target value first on direct edits or accepted popup confirmation (drafts stay in the popup until confirmation). If `onValueChange` starts another selection synchronously, the stale `onChange` is skipped and `onChange` reports the newer target. |
| `onChange` | `(value: TransferTargetItem[] \| null) => void` | Reports the target value in order after `onValueChange`. |
| `onSearch` | `(query: string, side: 'source' \| 'target') => void` | Fired when the search query changes on either `'source'` or `'target'` panel. |
| `onLoadError` | `(error: unknown) => void` | Reports asynchronous source loader errors. |
| `onTargetAction` | `(key: string, item: TransferItem) => void` | Fired when a custom action from `targetActions` is selected in the target menu. |
| `onRename` | `(value: TransferValue, label: string) => void` | Fired when a target item is renamed via the target menu dialog. |
| `onOpenChange` | `(open: boolean) => void` | Fired when popup editor visibility changes are requested. |

### Transfer Instance Methods

Access `TransferInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `refresh` | `() => Promise<void>` | Reload remote source data from the current instance using the active source search query. |

### TransferTargetItem Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| number` | `-` | Unique item identifier (`TransferValue`). |
| `label` | `string` | `-` | Optional overridden display name (such as a renamed label). |
| `fixed` | `'left' \| 'right'` | `-` | Fixed position slot (`TransferFixed`), pinning the item to the leading or trailing group. |

### TransferItem Props

`TransferItem` extends `TransferTargetItem` with a required `label` and additional source item fields:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `-` | Display label of the item. |
| `disabled` | `boolean` | `false` | Disable selecting, moving, or operating on the item. |
| `required` | `boolean` | `false` | Prevent unchecking or removing the item from the target selection. |
| `group` | `string` | `-` | Optional group heading rendered in the source list. |
| `tip` | `string \| (() => ReactNode)` | `-` | Tooltip content rendered on an info icon next to the item label. |

### TransferTargetAction Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `key` | `string` | `-` | Action key passed to `onTargetAction`. |
| `label` | `string` | `-` | Menu item label. |
| `danger` | `boolean` | `false` | Style the menu item as a destructive action. |
| `disabled` | `boolean \| ((item: TransferItem) => boolean)` | `false` | Disable the action statically or per item. |
