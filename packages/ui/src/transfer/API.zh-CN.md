## API

从 `@cedar-design/ui-react/transfer` 导入 `Transfer` 及公开类型（`TransferProps`、`TransferInstance`、`TransferItem`、`TransferTargetItem`、`TransferValue`、`TransferFixed`、`TransferFilter`、`TransferTargetAction`、`TransferTargetOperation`）。按需加载样式时导入 `@cedar-design/ui-react/transfer/style`。

根元素支持透传原生 `HTMLAttributes<HTMLDivElement>` 属性（不含 `onChange`、`defaultValue`、`title`、`children`）。

### Transfer Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `data` | 提供本地源数据列表，或传入接收 `(query, { signal })` 的异步选项加载器。 | `readonly TransferItem[] \| OptionsLoader<TransferItem>` | `-` |
| `value` | 受控的目标已选项数组。 | `TransferTargetItem[] \| null` | `-` |
| `defaultValue` | 非受控模式下的初始目标项数组。 | `TransferTargetItem[]` | `[]` |
| `disabled` | 禁用穿梭框编辑（默认继承外层表单 `disabled`）。 | `boolean` | `-` |
| `readOnly` | 保持只读不可修改（默认继承外层表单 `readOnly`）。 | `boolean` | `-` |
| `readPretty` | 以阅读态呈现已选字段摘要（默认继承外层表单 `readPretty`）。 | `boolean` | `-` |
| `showSelected` | 是否在源面板中保留展示已选项目；设为 `false` 时已选项仅出现在目标面板。 | `boolean` | `true` |
| `showSelectAll` | 是否在源面板标题栏展示全选复选框控件。 | `boolean` | `true` |
| `sourceTitle` | 自定义源面板标题文案，优先于 `title[0]`。 | `string` | `-` |
| `targetTitle` | 自定义目标面板标题文案，优先于 `title[1]`。 | `string` | `-` |
| `title` | 源面板与目标面板标题数组 `[source, target]`。 | `readonly string[]` | `['全选', '已选']` |
| `clearText` | 目标面板头部清空按钮文本；设为空字符串 `""` 时渲染清空图标按钮。 | `string` | `-` |
| `showSearch` | 是否同时开启源面板与目标面板的搜索框。 | `boolean` | `false` |
| `sourceFilterable` | 是否单独开启源面板搜索。 | `boolean` | `false` |
| `targetFilterable` | 是否单独开启目标面板搜索。 | `boolean` | `false` |
| `filter` | 自定义项目搜索匹配函数 `(search: string, item: TransferItem, type: 'source' \| 'target') => boolean`。 | `TransferFilter` | `-` |
| `sourceFilterPlaceholder` | 源面板搜索输入框的占位提示。 | `string` | `-` |
| `targetFilterPlaceholder` | 目标面板搜索输入框的占位提示。 | `string` | `-` |
| `sourceSearchProps` | 向源面板搜索输入框透传原生属性。 | `InputHTMLAttributes<HTMLInputElement>` | `-` |
| `targetSearchProps` | 向目标面板搜索输入框透传原生属性。 | `InputHTMLAttributes<HTMLInputElement>` | `-` |
| `virtualScroll` | 是否开启面板虚拟滚动（目标面板启用 `targetDraggable` 时保持拖拽列表渲染）。 | `boolean` | `false` |
| `targetDraggable` | 是否启用目标列表拖拽排序（同时保留当前筛选条件外项目的相对位置）。 | `boolean` | `false` |
| `targetOperation` | 目标项操作形式：`'remove'` 显示移除按钮；`'menu'` 显示更多菜单（支持重命名、冻结到左侧/右侧、取消冻结、自定义动作与删除，`TransferTargetOperation`）。 | `'remove' \| 'menu'` | `'remove'` |
| `targetActions` | `targetOperation="menu"` 时附加在目标项菜单中的自定义操作项列表。 | `readonly TransferTargetAction[]` | `[]` |
| `editMode` | 字段编辑模式；弹层模式（`'click'` 或 `'dblclick'`）下弹层内的源列表和目标列表操作共同更新同一份草稿，确认前草稿留在弹层内。 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | 弹层编辑模式下的受控弹层显示状态。 | `boolean` | `-` |
| `defaultOpen` | 弹层编辑模式下的初始显示状态。 | `boolean` | `false` |
| `popupContainer` | 弹层编辑面板挂载容器；传 `false` 时就地挂载。 | `string \| HTMLElement \| false` | `-` |
| `beforeCommit` | 弹层编辑确认守卫，接收 `{ value, previousValue }`、`done` 和 `{ signal, event }`。 | `CommitGuard<TransferTargetItem[] \| null>` | `-` |
| `placeholder` | 弹层编辑触发器为空时的占位提示。 | `string` | `-` |
| `openTriggerTarget` | 弹层编辑的打开触发区域。 | `'field' \| 'icon'` | `'field'` |
| `emptyValues` | 自定义字段判空值集合。 | `readonly unknown[]` | `-` |
| `emptyText` | 阅读态或弹层触发器在值为空时的展示文案。 | `string` | `'-'` |
| `clearable` | 弹层编辑面板中是否启用清空按钮。 | `boolean` | `false` |
| `emptyValue` | 弹层编辑清空动作写入的目标值（默认清空为 `[]`）。 | `TransferTargetItem[] \| null \| (() => TransferTargetItem[] \| null)` | `-` |

### Transfer Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderSource` | `(scope: { data: TransferItem[]; selectedKeys: TransferValue[]; onSelect(keys: TransferValue[]): void }) => ReactNode` | 自定义源面板主体内容渲染。 |
| `renderTarget` | `(scope: { data: TransferItem[]; selectedKeys: TransferValue[]; onSelect(keys: TransferValue[]): void }) => ReactNode` | 自定义目标面板主体内容渲染。 |
| `renderSourceTitle` | `(scope: { countTotal: number; countSelected: number; searchValue: string; checked: boolean; indeterminate: boolean; onSelectAllChange(checked: boolean): void; onClear(): void }) => ReactNode` | 自定义源面板标题栏渲染。 |
| `renderTargetTitle` | `(scope: { countTotal: number; countSelected: number; searchValue: string; checked: boolean; indeterminate: boolean; onSelectAllChange(checked: boolean): void; onClear(): void }) => ReactNode` | 自定义目标面板标题栏渲染。 |
| `renderItem` | `(scope: { value: TransferValue; label: string; item: TransferItem }) => ReactNode` | 自定义面板中单个数据项的内容渲染。 |
| `renderRead` | `(value: TransferTargetItem[] \| null, text: string) => ReactNode` | 自定义阅读态（`readPretty`）展示内容。 |

### Transfer Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: TransferTargetItem[] \| null) => void` | 直接编辑或确认弹窗时先报告目标值；弹窗草稿在确认前留在弹窗内。若 `onValueChange` 同步发起新的选择，同轮旧的 `onChange` 会跳过并由新选择报告最新目标值。 |
| `onChange` | `(value: TransferTargetItem[] \| null) => void` | 在 `onValueChange` 之后依次报告目标值。 |
| `onSearch` | `(query: string, side: 'source' \| 'target') => void` | 任一面板搜索词变更时报告查询词及面板侧（`'source'` 或 `'target'`）。 |
| `onLoadError` | `(error: unknown) => void` | 异步候选加载器报错时报告错误对象。 |
| `onTargetAction` | `(key: string, item: TransferItem) => void` | 点击目标项菜单中的自定义动作（`targetActions`）时触发。 |
| `onRename` | `(value: TransferValue, label: string) => void` | 目标项通过重命名弹窗保存新名称后触发。 |
| `onOpenChange` | `(open: boolean) => void` | 弹层编辑面板打开/关闭状态请求改变时触发。 |

### Transfer Methods

通过 `ref` 获取 `TransferInstance`：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `refresh` | `() => Promise<void>` | 使用当前源面板搜索词重新加载远程源数据。 |

### TransferTargetItem Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 项目唯一值（`TransferValue`）。 | `string \| number` | `-` |
| `label` | 可选覆盖名称（如重命名后的显示名称）。 | `string` | `-` |
| `fixed` | 固定位置标记（`TransferFixed`），排序时固定在起始或末尾区段。 | `'left' \| 'right'` | `-` |

### TransferItem Props

`TransferItem` 继承 `TransferTargetItem` 全部属性，其中 `label` 为必填，并扩展以下源项字段：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `label` | 源项展示名称。 | `string` | `-` |
| `disabled` | 是否禁用该项目（禁止勾选、移除及菜单操作）。 | `boolean` | `false` |
| `required` | 是否为必选项（不可从目标列表移除或在源列表取消勾选）。 | `boolean` | `false` |
| `group` | 源列表分组标题名称（相邻同组项合并展示分组头）。 | `string` | `-` |
| `tip` | 项目辅助提示内容，展示信息图标悬停提示。 | `string \| (() => ReactNode)` | `-` |

### TransferTargetAction Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `key` | 自定义动作标识，传递给 `onTargetAction`。 | `string` | `-` |
| `label` | 菜单项显示文本。 | `string` | `-` |
| `danger` | 是否以危险动作样式高亮展示。 | `boolean` | `false` |
| `disabled` | 是否禁用该菜单动作，支持按当前行项目动态判断。 | `boolean \| ((item: TransferItem) => boolean)` | `false` |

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

## 阅读方向与键盘交互

`Transfer` 通过源候选面板中的复选框直接维护已选目标列表。源候选面板位于阅读起始侧（inline-start），已选目标面板位于阅读结束侧（inline-end）；在 RTL 阅读方向下，源面板居右、目标面板居左。面板标题、搜索框、清空按钮与行操作按钮的间距及拼接圆角均随阅读方向自动翻转。

动态切换阅读方向不会修改受控 `value`（或非受控内部选值）、已选项排列顺序、搜索过滤词或项目冻结状态。目标面板开启 `targetDraggable` 后的上下拖拽排序语义保持不变。目标项的移除按钮与更多操作菜单（`targetOperation`）均支持键盘访问，`required` 必选项与 `disabled` 禁用项无法被移除。冻结配置 `fixed: 'left' | 'right'` 保持既有的前后业务分区语义，不会随阅读方向切换而互换。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-transfer-border-color` | `var(--c-color-neutral-3)` | `border` |
| `--c-transfer-border-radius` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-transfer-border-width` | `var(--c-sys-border-width)` | `border`, `margin-inline-start` |
| `--c-transfer-checkbox-padding-left` | `var(--c-sys-space-3)` | `padding-inline-start` |
| `--c-transfer-clear-text-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-transfer-draggable-list-padding-vertical` | `var(--c-sys-space-4)` | `padding` |
| `--c-transfer-footer-height` | `var(--c-size-10)` | `height` |
| `--c-transfer-footer-padding-horizontal` | `var(--c-sys-space-4)` | `inset-inline-end`, `padding` |
| `--c-transfer-group-title-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-transfer-group-title-height` | `var(--c-size-9)` | `height` |
| `--c-transfer-group-title-line-height` | `var(--c-size-7)` | `line-height` |
| `--c-transfer-group-title-padding-top` | `var(--c-sys-space-4)` | `padding` |
| `--c-transfer-header-background-color` | `var(--c-sys-color-surface-muted)` | `background-color` |
| `--c-transfer-header-count-margin-right` | `var(--c-sys-space-1)` | `margin-inline-end` |
| `--c-transfer-header-flex-basis` | `var(--c-size-11)` | `flex` |
| `--c-transfer-header-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-transfer-header-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-transfer-header-selected-count-margin-left` | `var(--c-sys-space-4)` | `margin-inline-start` |
| `--c-transfer-header-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-transfer-header-title-margin-right` | `var(--c-sys-space-4)` | `margin-inline-end` |
| `--c-transfer-header-unit-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-transfer-header-unit-text-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-transfer-height` | `400px` | `height` |
| `--c-transfer-icon-background-color` | `var(--c-sys-color-fill-default)` | `background-color` |
| `--c-transfer-icon-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-transfer-icon-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-transfer-item-background-color` | `transparent` | `background-color` |
| `--c-transfer-item-background-color-disabled` | `transparent` | `background-color` |
| `--c-transfer-item-background-color-hover` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-transfer-item-drag-handle-margin-right` | `var(--c-sys-space-4)` | `margin-inline-end` |
| `--c-transfer-item-draggable-background-color-blink` | `var(--c-sys-color-state-selected)` | `background-color` |
| `--c-transfer-item-draggable-background-color-dragging` | `var(--c-sys-color-surface-muted)` | `background-color` |
| `--c-transfer-item-draggable-gap-background-color` | `var(--c-primary-6)` | `background-color` |
| `--c-transfer-item-draggable-gap-height` | `var(--c-sys-space-1)` | `border-radius`, `bottom`, `height`, `top` |
| `--c-transfer-item-draggable-text-color-dragging` | `var(--c-sys-color-content-decorative)` | `color` |
| `--c-transfer-item-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-transfer-item-height` | `var(--c-size-9)` | `height`, `line-height` |
| `--c-transfer-item-padding-horizontal` | `var(--c-spacing-5)` | `padding` |
| `--c-transfer-item-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-transfer-item-text-color-disabled` | `var(--c-sys-color-content-decorative)` | `color` |
| `--c-transfer-item-text-color-hover` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-transfer-item-tip-margin-left` | `var(--c-sys-space-4)` | `margin-inline-start` |
| `--c-transfer-operation-buttons-gap` | `var(--c-sys-space-5)` | `margin-top` |
| `--c-transfer-operation-menu-button-border-radius` | `var(--c-sys-radius-md)` | `border-radius` |
| `--c-transfer-operation-menu-button-padding-horizontal` | `var(--c-sys-space-5)` | `padding` |
| `--c-transfer-operation-menu-button-padding-vertical` | `7px` | `padding` |
| `--c-transfer-operation-menu-min-width` | `140px` | `min-width` |
| `--c-transfer-operation-menu-padding` | `var(--c-sys-space-2)` | `padding` |
| `--c-transfer-operation-padding-horizontal` | `var(--c-sys-space-7)` | `padding` |
| `--c-transfer-operation-words-button-padding-horizontal` | `var(--c-sys-space-5)` | `padding` |
| `--c-transfer-pagination-input-width` | `var(--c-size-6)` | `width` |
| `--c-transfer-pagination-separator-gap` | `var(--c-sys-space-4)` | `padding` |
| `--c-transfer-search-padding-bottom` | `var(--c-sys-space-2)` | `padding-block` |
| `--c-transfer-search-padding-left` | `var(--c-sys-space-5)` | `padding-inline` |
| `--c-transfer-search-padding-right` | `var(--c-sys-space-5)` | `padding-inline` |
| `--c-transfer-search-padding-top` | `var(--c-sys-space-4)` | `padding-block` |
| `--c-transfer-title-height` | `var(--c-size-10)` | `height`, `line-height` |
| `--c-transfer-transition-timing-function-linear` | `var(--c-transition-timing-function-linear)` | `animation-timing-function` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-transfer-border-color: var(--c-color-neutral-3);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
