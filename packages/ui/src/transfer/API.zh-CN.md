## API

从 `@cedar-design/ui-react/transfer` 导入 `Transfer` 及公开类型（`TransferProps`、`TransferInstance`、`TransferItem`、`TransferTargetItem`、`TransferValue`、`TransferFixed`、`TransferFilter`、`TransferTargetAction`、`TransferTargetOperation`）。按需加载样式时导入 `@cedar-design/ui-react/transfer/style`。

根元素支持透传原生 `HTMLAttributes<HTMLDivElement>` 属性（不含 `onChange`、`defaultValue`、`title`、`children`）。

### Transfer 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data` | `readonly TransferItem[] \| OptionsLoader<TransferItem>` | `-` | 提供本地源数据列表，或传入接收 `(query, { signal })` 的异步选项加载器。 |
| `value` | `TransferTargetItem[] \| null` | `-` | 受控的目标已选项数组。 |
| `defaultValue` | `TransferTargetItem[]` | `[]` | 非受控模式下的初始目标项数组。 |
| `disabled` | `boolean` | `-` | 禁用穿梭框编辑（默认继承外层表单 `disabled`）。 |
| `readOnly` | `boolean` | `-` | 保持只读不可修改（默认继承外层表单 `readOnly`）。 |
| `readPretty` | `boolean` | `-` | 以阅读态呈现已选字段摘要（默认继承外层表单 `readPretty`）。 |
| `showSelected` | `boolean` | `true` | 是否在源面板中保留展示已选项目；设为 `false` 时已选项仅出现在目标面板。 |
| `showSelectAll` | `boolean` | `true` | 是否在源面板标题栏展示全选复选框控件。 |
| `sourceTitle` | `string` | `-` | 自定义源面板标题文案，优先于 `title[0]`。 |
| `targetTitle` | `string` | `-` | 自定义目标面板标题文案，优先于 `title[1]`。 |
| `title` | `readonly string[]` | `['全选', '已选']` | 源面板与目标面板标题数组 `[source, target]`。 |
| `clearText` | `string` | `-` | 目标面板头部清空按钮文本；设为空字符串 `""` 时渲染清空图标按钮。 |
| `showSearch` | `boolean` | `false` | 是否同时开启源面板与目标面板的搜索框。 |
| `sourceFilterable` | `boolean` | `false` | 是否单独开启源面板搜索。 |
| `targetFilterable` | `boolean` | `false` | 是否单独开启目标面板搜索。 |
| `filter` | `TransferFilter` | `-` | 自定义项目搜索匹配函数 `(search: string, item: TransferItem, type: 'source' \| 'target') => boolean`。 |
| `sourceFilterPlaceholder` | `string` | `-` | 源面板搜索输入框的占位提示。 |
| `targetFilterPlaceholder` | `string` | `-` | 目标面板搜索输入框的占位提示。 |
| `sourceSearchProps` | `InputHTMLAttributes<HTMLInputElement>` | `-` | 向源面板搜索输入框透传原生属性。 |
| `targetSearchProps` | `InputHTMLAttributes<HTMLInputElement>` | `-` | 向目标面板搜索输入框透传原生属性。 |
| `virtualScroll` | `boolean` | `false` | 是否开启面板虚拟滚动（目标面板启用 `targetDraggable` 时保持拖拽列表渲染）。 |
| `targetDraggable` | `boolean` | `false` | 是否启用目标列表拖拽排序（同时保留当前筛选条件外项目的相对位置）。 |
| `targetOperation` | `'remove' \| 'menu'` | `'remove'` | 目标项操作形式：`'remove'` 显示移除按钮；`'menu'` 显示更多菜单（支持重命名、冻结到左侧/右侧、取消冻结、自定义动作与删除，`TransferTargetOperation`）。 |
| `targetActions` | `readonly TransferTargetAction[]` | `[]` | `targetOperation="menu"` 时附加在目标项菜单中的自定义操作项列表。 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 字段编辑模式；弹层模式（`'click'` 或 `'dblclick'`）下弹层内的源列表和目标列表操作共同更新同一份草稿，确认前草稿留在弹层内。 |
| `open` | `boolean` | `-` | 弹层编辑模式下的受控弹层显示状态。 |
| `defaultOpen` | `boolean` | `false` | 弹层编辑模式下的初始显示状态。 |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | 弹层编辑面板挂载容器；传 `false` 时就地挂载。 |
| `beforeCommit` | `CommitGuard<TransferTargetItem[] \| null>` | `-` | 弹层编辑确认守卫，接收 `{ value, previousValue }`、`done` 和 `{ signal, event }`。 |
| `placeholder` | `string` | `-` | 弹层编辑触发器为空时的占位提示。 |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | 弹层编辑的打开触发区域。 |
| `emptyValues` | `readonly unknown[]` | `-` | 自定义字段判空值集合。 |
| `emptyText` | `string` | `'-'` | 阅读态或弹层触发器在值为空时的展示文案。 |
| `clearable` | `boolean` | `false` | 弹层编辑面板中是否启用清空按钮。 |
| `emptyValue` | `TransferTargetItem[] \| null \| (() => TransferTargetItem[] \| null)` | `-` | 弹层编辑清空动作写入的目标值（默认清空为 `[]`）。 |

### Transfer 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderSource` | `(scope: { data: TransferItem[]; selectedKeys: TransferValue[]; onSelect(keys: TransferValue[]): void }) => ReactNode` | 自定义源面板主体内容渲染。 |
| `renderTarget` | `(scope: { data: TransferItem[]; selectedKeys: TransferValue[]; onSelect(keys: TransferValue[]): void }) => ReactNode` | 自定义目标面板主体内容渲染。 |
| `renderSourceTitle` | `(scope: { countTotal: number; countSelected: number; searchValue: string; checked: boolean; indeterminate: boolean; onSelectAllChange(checked: boolean): void; onClear(): void }) => ReactNode` | 自定义源面板标题栏渲染。 |
| `renderTargetTitle` | `(scope: { countTotal: number; countSelected: number; searchValue: string; checked: boolean; indeterminate: boolean; onSelectAllChange(checked: boolean): void; onClear(): void }) => ReactNode` | 自定义目标面板标题栏渲染。 |
| `renderItem` | `(scope: { value: TransferValue; label: string; item: TransferItem }) => ReactNode` | 自定义面板中单个数据项的内容渲染。 |
| `renderRead` | `(value: TransferTargetItem[] \| null, text: string) => ReactNode` | 自定义阅读态（`readPretty`）展示内容。 |

### Transfer 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: TransferTargetItem[] \| null) => void` | 直接编辑或确认弹窗时先报告目标值；弹窗草稿在确认前留在弹窗内。若 `onValueChange` 同步发起新的选择，同轮旧的 `onChange` 会跳过并由新选择报告最新目标值。 |
| `onChange` | `(value: TransferTargetItem[] \| null) => void` | 在 `onValueChange` 之后依次报告目标值。 |
| `onSearch` | `(query: string, side: 'source' \| 'target') => void` | 任一面板搜索词变更时报告查询词及面板侧（`'source'` 或 `'target'`）。 |
| `onLoadError` | `(error: unknown) => void` | 异步候选加载器报错时报告错误对象。 |
| `onTargetAction` | `(key: string, item: TransferItem) => void` | 点击目标项菜单中的自定义动作（`targetActions`）时触发。 |
| `onRename` | `(value: TransferValue, label: string) => void` | 目标项通过重命名弹窗保存新名称后触发。 |
| `onOpenChange` | `(open: boolean) => void` | 弹层编辑面板打开/关闭状态请求改变时触发。 |

### Transfer 实例方法

通过 `ref` 获取 `TransferInstance`：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `refresh` | `() => Promise<void>` | 使用当前源面板搜索词重新加载远程源数据。 |

### TransferTargetItem 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string \| number` | `-` | 项目唯一值（`TransferValue`）。 |
| `label` | `string` | `-` | 可选覆盖名称（如重命名后的显示名称）。 |
| `fixed` | `'left' \| 'right'` | `-` | 固定位置标记（`TransferFixed`），排序时固定在起始或末尾区段。 |

### TransferItem 属性

`TransferItem` 继承 `TransferTargetItem` 全部属性，其中 `label` 为必填，并扩展以下源项字段：

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `label` | `string` | `-` | 源项展示名称。 |
| `disabled` | `boolean` | `false` | 是否禁用该项目（禁止勾选、移除及菜单操作）。 |
| `required` | `boolean` | `false` | 是否为必选项（不可从目标列表移除或在源列表取消勾选）。 |
| `group` | `string` | `-` | 源列表分组标题名称（相邻同组项合并展示分组头）。 |
| `tip` | `string \| (() => ReactNode)` | `-` | 项目辅助提示内容，展示信息图标悬停提示。 |

### TransferTargetAction 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `key` | `string` | `-` | 自定义动作标识，传递给 `onTargetAction`。 |
| `label` | `string` | `-` | 菜单项显示文本。 |
| `danger` | `boolean` | `false` | 是否以危险动作样式高亮展示。 |
| `disabled` | `boolean \| ((item: TransferItem) => boolean)` | `false` | 是否禁用该菜单动作，支持按当前行项目动态判断。 |
