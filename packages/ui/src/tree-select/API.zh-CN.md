## API

从 `@cedar-design/ui-react/tree-select` 导入 `TreeSelect`、`TreeSelectProps`、`TreeSelectValue`、`TreeSelectLabelValue`、`TreeSelectInstance`、`TreeSelectTreeOptions`、`TreeSelectTriggerOptions`、`TreeSelectTriggerScope`、`TreeSelectNodeStatus`、`TreeSelectReadSlotProps`。按需样式入口为 `@cedar-design/ui-react/tree-select/style`。

打开虚拟下拉列表、启用虚拟滚动或活动节点的位置变化时，下拉列表会自动滚动到活动节点；节点位置保持不变时，更新会保留手动滚动的位置。活动节点挂载期间，字段暴露对应的活动项引用（`aria-activedescendant`）。

禁用外层原生 `fieldset` 字段组会关闭直输下拉菜单（包括挂载在字段组外的菜单）；直输和弹层编辑都会中止根节点数据请求并阻止新请求，禁用期间调用 `refresh()` 也不会发起新请求。重新启用 `fieldset` 后可重新打开非受控菜单，首个 `legend` 内的字段仍可正常交互。

### TreeSelect Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控选中值（单值、值数组或 `{ value, label }` 对象/数组）；从已受控的值切换为 `undefined` 时会清除当前选择并恢复本地非受控管理。 | `TreeSelectValue` | `-` |
| `defaultValue` | 非受控模式下的初始选中值。 | `TreeSelectValue` | `-` |
| `data` | 树节点数组或根候选异步加载函数 `(query, { signal })`（支持服务端过滤）。 | `readonly TreeNodeData[] \| OptionsLoader<TreeNodeData>` | `[]` |
| `fieldNames` | 自定义树节点的业务字段映射（`value`、`label`、`children`、`disabled`、`isLeaf` 等）。 | `TreeFieldNames` | `{}` |
| `loadMore` | 异步加载子节点；子节点加载期间键盘操作不会切换该分支的展开状态，加载成功后可继续导航，并自动刷新本地搜索匹配结果（包括加载器直接向原节点追加子项的情况）。 | `(node: TreeNodeData) => Promise<void>` | `-` |
| `multiple` | 是否启用多选模式。 | `boolean` | `false` |
| `treeCheckable` | 是否启用树节点复选框多选。 | `boolean` | `false` |
| `treeCheckStrictly` | 复选框模式下是否使父子节点勾选状态相互独立。 | `boolean` | `false` |
| `treeCheckedStrategy` | 复选框勾选结果回传策略。 | `'all' \| 'parent' \| 'child'` | `'all'` |
| `selectable` | 控制可选节点范围；传 `'leaf'` 仅允许选择末级叶节点（点击父分支自动切换展开），也可传布尔值或判断函数。 | `TreeSelectableType \| 'leaf'` | `true` |
| `labelInValue` | 是否在值与提交回调中使用包含 `{ value, label }` 的对象（`TreeSelectLabelValue`）。 | `boolean` | `false` |
| `fallbackOption` | 当已选值在当前候选树中缺失时，是否保留回显或通过函数构造回显节点。 | `boolean \| ((key: TreeNodeValue) => TreeNodeData)` | `true` |
| `treeProps` | 透传给内部 `Tree` 的附加配置（如 `showLine`、展开控制、`virtualListProps` 等）；候选数据、尺寸、选中状态与选中事件由顶层 `TreeSelect` 统一管理。 | `TreeSelectTreeOptions` | `-` |
| `size` | 选择框及内部树的尺寸（可继承外层 `Form` 尺寸）。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |

点击编辑弹层中的**清空搜索**按钮会重置查询词并把焦点交回搜索框，同时保留已选节点；远程数据源会使用空查询重新加载。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `filterable` | 是否启用输入搜索。 | `boolean` | `false`（多选时为 `true`） |
| `inputValue` | 受控的搜索输入词。 | `string` | `-` |
| `defaultInputValue` | 非受控模式下的初始搜索输入词。 | `string` | `''` |
| `retainInputValue` | 是否在选中节点或关闭弹窗后保留搜索词；默认在选中或弹窗实际关闭时清空。在直接编辑模式下，若选中后的 `onInputValueChange` 回调重新打开列表，新列表会保持打开并使用本次搜索词。 | `boolean` | `false` |
| `searchFields` | 默认本地过滤匹配的节点字段列表。 | `readonly ('label' \| 'value')[]` | `['label']` |
| `caseSensitive` | 默认本地搜索匹配是否区分大小写。 | `boolean` | `false` |
| `filterTreeNode` | 自定义本地搜索节点匹配函数。 | `(query: string, node: TreeNodeData) => boolean` | `-` |
| `disableFilter` | 是否禁用本地过滤（传入远程根候选加载函数且未传 `filterTreeNode` 时默认不执行本地二次过滤）。 | `boolean` | `false` |
| `open` | 受控的下拉面板或编辑弹层展开状态。在直接编辑模式下，发起关闭请求会立即停用旧树的选择、勾选和展开；若父组件保持受控列表打开，后续交互仍可正常操作。 | `boolean` | `-` |
| `defaultOpen` | 非受控模式下的初始展开状态。 | `boolean` | `false` |
| `openTriggerTarget` | 打开下拉或编辑弹层的点击触发区域。 | `'field' \| 'icon'` | `'field'` |
| `popupContainer` | 下拉菜单或编辑弹层的挂载容器（只取顶层此属性）；传 `false` 时就地挂载。 | `string \| HTMLElement \| false` | `-` |
| `triggerProps` | 透传给直接编辑模式下拉 `Trigger` 的呈现与定位配置（开关状态、禁用和挂载容器由顶层控制）。 | `TreeSelectTriggerOptions` | `-` |
| `dropdownClassName` | 下拉候选面板附加类名。 | `string \| string[]` | `-` |
| `dropdownStyle` | 下拉候选面板内联样式。 | `CSSProperties` | `-` |
| `scrollbar` | 是否为候选树启用自定义滚动条容器或传入滚动条配置。 | `boolean \| ListScrollbarProps` | `true` |
| `showHeaderOnEmpty` | 无匹配节点显示空状态时是否保留渲染 `header`。 | `boolean` | `false` |
| `showFooterOnEmpty` | 无匹配节点显示空状态时是否保留渲染 `footer`。 | `boolean` | `false` |
| `placeholder` | 未选择时的占位提示文案。 | `string` | `-` |
| `variant` | 选择框表面变体；省略时继承 `InputGroup`，默认回退到 `'outline'`。 | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `maxTagCount` | 多选模式下最多展示的已选标签数量，超出部分折叠为 `+N` 标签。 | `number` | `-` |
| `loading` | 是否处于加载状态（与远程根加载器状态合并）。 | `boolean` | `false` |
| `loadingMode` | 加载指示器展示模式。 | `'default' \| 'line'` | `'default'` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `disabled` | 是否禁用组件（默认继承表单 `disabled`）。 | `boolean` | `-` |
| `readOnly` | 是否设为只读（默认继承表单 `readOnly`）。 | `boolean` | `-` |
| `readPretty` | 是否启用阅读态呈现（默认继承表单 `readPretty`）。 | `boolean` | `-` |
| `clearable` | 是否允许一键清空已选项。 | `boolean` | `false` |
| `emptyValue` | 清空时写入的目标空值。直输编辑时，若函数形式的 `emptyValue` 同步替换选值、禁用字段或移除字段，本次清空会取消。 | `TreeSelectValue \| (() => TreeSelectValue \| undefined)` | `-` |
| `emptyValues` | 视为空值的集合（用于过滤空值及表单判空）。 | `readonly unknown[]` | `[undefined, null, '']` |
| `emptyText` | 阅读态（`readPretty`）下无选中项时的占位文本。 | `string` | `'-'` |
| `editMode` | 编辑模式：默认 `'direct'` 直排下拉树，设为 `'click'` 或 `'dblclick'` 启用延迟弹层编辑（弹层内移除标签与勾选树节点共同更新同一份草稿）。 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `needConfirm` | 延迟弹层编辑模式下是否需要点击确认才提交草稿（延迟多选默认需要确认，单选默认即选即提交）。 | `boolean` | `!!multiple` |
| `beforeCommit` | 延迟弹层编辑提交守卫，拒绝草稿时阻止提交并在即选模式下回滚草稿。 | `CommitGuard<TreeSelectValue \| undefined>` | `-` |

### TreeSelect Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `prefix` | `ReactNode` | 选择框前缀节点。 |
| `suffix` | `ReactNode` | 选择框后缀附加节点。 |
| `loadingIcon` | `ReactNode` | 自定义选择框加载图标。 |
| `header` | `ReactNode` | 下拉候选面板顶部自定义区域。 |
| `footer` | `ReactNode` | 下拉候选面板底部自定义区域。 |
| `empty` | `ReactNode` | 无匹配候选节点时的自定义空状态内容。 |
| `renderLoader` | `() => ReactNode` | 下拉面板处于 `loading` 状态时的自定义加载占位渲染函数。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义选择框清空按钮渲染函数。 |
| `renderArrowIcon` | `(scope: { focus: boolean; menuOpen: boolean }) => ReactNode` | 自定义右侧下拉箭头图标。 |
| `renderSearchIcon` | `() => ReactNode` | 可搜索下拉框展开时的自定义搜索状态图标。 |
| `renderSelected` | `() => ReactNode` | 自定义选择框内整个已选内容的展示节点。 |
| `renderLabel` | `(item: TreeSelectLabelValue) => ReactNode` | 自定义单个已选项（单选文本或多选 `Tag` 内容）的标签渲染。 |
| `renderTreeLabel` | `(node: TreeNodeData, status: TreeSelectNodeStatus) => ReactNode` | 自定义下拉树节点的标题渲染（返回 `null` 或 `undefined` 时回退显示节点默认 `label`）。 |
| `renderTreeExtra` | `(node: TreeNodeData, status: TreeSelectNodeStatus) => ReactNode` | 自定义下拉树节点标签旁的尾部内容；尾部操作可独立点击，不会触发节点选择。 |
| `renderTrigger` | `(scope: TreeSelectTriggerScope) => ReactElement` | 自定义触发器元素；需将 `scope.triggerProps` 透传给自定义可聚焦触发元素。 |
| `renderRead` | `(scope: { value: TreeSelectValue \| undefined; text: string }) => ReactNode` | 自定义阅读态（`readPretty`）展示内容。 |

### TreeSelect Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: TreeSelectValue \| undefined) => void` | 模型选中值提交变更时触发。 |
| `onChange` | `(value: TreeSelectValue \| undefined) => void` | 模型选中值提交变更时触发（紧随 `onValueChange` 调用）。 |
| `onInputValueChange` | `(query: string) => void` | 搜索框输入词更新时触发。 |
| `onSearch` | `(query: string) => void` | 用户输入改变查询词并发起搜索时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 下拉菜单或编辑弹层展开状态请求变更时触发。 |
| `onClear` | `() => void` | 点击清空按钮完成清除操作时触发。 |
| `onLoadError` | `(error: unknown, node?: TreeNodeData) => void` | 根候选加载器或 `loadMore` 子节点加载失败时触发；子节点加载错误会附带对应 `node`。 |
| `onKeyDown` | `KeyboardEventHandler<HTMLInputElement>` | 标准搜索输入框的按键回调。若 `Enter` 的回调移除或禁用了当前活动节点，或关闭后重新打开下拉树，再按一次 `Enter` 可从当前节点中选择；同键节点记录更新时会使用最新记录。 |
| `onBlur` | `FocusEventHandler<HTMLInputElement>` | 选择框内部输入框失焦时触发。 |

### TreeSelect Methods

通过 `ref` 获取 `TreeSelectInstance`（别名 `TreeSelectExpose`）：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦选择框（延迟编辑模式下聚焦或请求打开编辑器）。 |
| `blur` | `() => void` | 使当前选择框或已打开的编辑弹层失焦。 |
| `refresh` | `() => Promise<void>` | 使用当前查询词重新加载远程根候选数据（外层 `fieldset` 禁用期间直接返回已完成的 `Promise` 且不发起新请求）。 |

## Types

```ts
import {
  TreeSelect,
  type TreeSelectEmits,
  type TreeSelectExpose,
  type TreeSelectInstance,
  type TreeSelectLabelValue,
  type TreeSelectNodeStatus,
  type TreeSelectProps,
  type TreeSelectReadSlotProps,
  type TreeSelectSlots,
  type TreeSelectTreeOptions,
  type TreeSelectTriggerOptions,
  type TreeSelectTriggerScope,
  type TreeSelectValue,
  type TreeSelectVariant,
} from '@cedar-design/ui-react'
```

```ts
export type TreeSelectReadSlotProps = Parameters<NonNullable<import("./TreeSelect").TreeSelectProps["renderRead"]>>[0]
export type TreeSelectVariant = (typeof treeSelectVariants)[number]
export type TreeSelectValue = null | TreeNodeValue | TreeNodeValue[] | TreeSelectLabelValue | TreeSelectLabelValue[]
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-tree-select-highlight-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-tree-select-option-background-color-active` | `var(--c-sys-color-fill-subtle)` | `background` |
| `--c-tree-select-option-border-radius` | `var(--c-select-popup-option-border-radius)` | `border-radius` |
| `--c-tree-select-popup-padding-left` | `var(--c-select-popup-padding-horizontal)` | `padding-inline-start` |
| `--c-tree-select-popup-padding-right` | `var(--c-select-popup-padding-horizontal)` | `padding-inline-end` |
| `--c-tree-select-popup-padding-vertical` | `var(--c-select-popup-padding-vertical)` | `padding`, `padding-block-end`, `padding-block-start` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-tree-select-option-background-color-active: var(--c-sys-color-fill-subtle);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
