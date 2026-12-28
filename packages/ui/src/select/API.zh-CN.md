## API

从 `@cedar-design/ui-react/select` 导入 `Select`（以及声明式子组件 `Select.Option` / `Option`、`Select.OptGroup` / `Optgroup`）与 `SelectProps`、`SelectInstance` 类型。按需加载样式时导入 `@cedar-design/ui-react/select/style`。

### Select Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控选值，配合 `onValueChange` 管理。数字与字符串保留各自的独立标识；对象值可通过 `fieldNames.value` 指定的键匹配。 | `SelectValue` | - |
| `defaultValue` | 非受控模式的初始选值。单选初值为空字符串 `''`，多选使用数组且初值为空数组 `[]`。 | `SelectValue` | 单选 `''`；多选 `[]` |
| `multiple` | 是否开启多选模式。 | `boolean` | `false` |
| `editMode` | 编辑方式。默认为打开锚定列表的 `'direct'`；设置 `'click'` 或 `'dblclick'` 启用弹层延迟编辑。 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `needConfirm` | 延迟编辑时是否需要点击确认才提交。多选延迟编辑默认需要确认，可通过 `needConfirm` 显式调整。清空后新增选项时，会根据最新草稿检查选择上限。 | `boolean` | - |
| `beforeCommit` | 延迟编辑提交前的守卫检查。可返回布尔值、Promise，或在回调中调用 `done`。检查未通过时保留已提交的值。`context.event` 是发起本次提交的选项激活、清空或确认事件。 | `(payload: { value: SelectValue; previousValue: SelectValue }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | - |
| `open` | 受控控制下拉列表或延迟编辑器的打开状态，配合 `onOpenChange` 使用。直接编辑时，关闭请求会立即停止旧候选响应；父组件保持受控列表打开时，后续仍可正常选择。 | `boolean` | - |
| `defaultOpen` | 非受控模式下列表或延迟编辑器的初始打开状态。 | `boolean` | `false` |
| `openTriggerTarget` | 触发打开列表或编辑器的目标区域；设为 `'icon'` 后可仅从字段图标打开。 | `'field' \| 'icon'` | `'field'` |
| `disabled` | 禁用组件交互（省略时继承表单设置）。原生 `fieldset` 禁用时会关闭直输 `Select` 的菜单，即使菜单挂载在字段组外；首个 `legend` 内的 `Select` 仍可操作。直输和弹层编辑在 `fieldset` 禁用时都会取消排队中的查询，并中止尚未完成的选项请求；字段组禁用期间调用 `refresh()` 不会发出请求。 | `boolean` | - |
| `readOnly` | 设为只读状态（省略时继承表单设置）。 | `boolean` | - |
| `readPretty` | 是否展示纯阅读态视图（省略时继承表单设置）。可通过 `renderRead` 自定义阅读态内容。 | `boolean` | - |
| `emptyText` | 阅读态下值为空时展示的占位文案（省略时继承表单设置或使用 `'-'`）。 | `string` | `'-'` |
| `clearable` | 是否允许一键清除已选值。清除多选时会保留禁用的已选项；清空回调在执行期间动态禁用已选项时，也会保留这些项。 | `boolean` | `true` |
| `emptyValue` | 指定清除操作后的目标值或取值函数。直输模式下，如果该函数同步替换选值、锁定或卸载字段，本次清除取消。多选模式下无效的非数组标量清除值会回退为 `[]`，并在开发环境发出警告提示。 | `SelectValue \| (() => SelectValue)` | - |
| `emptyValues` | 指定哪些取值在表单校验和阅读态中视为未选空值（省略时继承表单设置）。 | `readonly unknown[]` | - |

直输模式下，组合框和自定义触发器接收传入的 `aria-activedescendant`。JavaScript 调用方可传 `null` 清除该属性并保留与列表的关联；省略该属性或传入 `undefined` 时，恢复跟踪内置列表中的活动选项。

可搜索的点击编辑弹层提供**清空搜索**按钮。清空后焦点回到搜索框，已选值会保留。远程加载时，空查询会替换等待发送的搜索词。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `options` | 可提供基础值、选项对象（含 `value`、`label`、`disabled`、`tagProps`、`render(selected)`）和分组对象（含 `isGroup: true`、`label`、`options`）组成的数组，或远程加载函数 `(query, { signal }) => readonly SelectOption[] \| Promise<readonly SelectOption[]>`。 | `readonly SelectOption[] \| SelectOptionsLoader` | - |
| `fieldNames` | 将 `value`、`label`、`disabled`、`tagProps`、`render` 映射到业务选项对象的自定义字段名。 | `Partial<Record<'value' \| 'label' \| 'disabled' \| 'tagProps' \| 'render', string>>` | - |
| `filterable` | 是否可搜索过滤（多选默认开启）。传入对象并设置 `retainInputValue: true` 可在直排菜单关闭后保留搜索词。 | `boolean \| { retainInputValue?: boolean }` | 单选 `false`；多选 `true` |
| `inputValue` | 受控的搜索词文本，配合 `onInputValueChange` 管理。 | `string` | - |
| `defaultInputValue` | 非受控模式的初始搜索词。 | `string` | `''` |
| `filterOption` | 本地过滤策略。静态选项默认启用本地过滤；可传 `false` 关闭本地过滤，或传入自定义谓词函数。 | `boolean \| ((query: string, option: SelectOptionData) => boolean)` | - |
| `caseSensitive` | 本地默认过滤匹配时是否区分大小写。 | `boolean` | `false` |
| `searchFields` | 本地默认过滤匹配的字段列表，默认匹配标签；将 `'value'` 加入数组可同时匹配选项值。 | `readonly ('label' \| 'value')[]` | `['label']` |
| `searchDelay` | 搜索通知（`onSearch`）及远程加载查询的防抖延迟毫秒数。应为有限非负数，无效值会在开发环境发出提示。 | `number` | `500` |
| `creatable` | 是否允许根据当前搜索词动态提供新选项。 | `boolean` | `false` |
| `fallbackOption` | 为当前选项列表中缺失的已选值保留或构造回退选项对象，可传函数 `(value) => SelectOptionData` 自定义回退项。 | `boolean \| ((value: SelectOptionValue) => SelectOptionData)` | `true` |
| `showExtraOptions` | 控制下拉列表中是否展示由 `creatable` 或 `fallbackOption` 生成的补充选项。 | `boolean` | `true` |
| `limit` | 多选允许选择的最大数量，`0` 表示不限制。应为非负整数，无效值会在开发环境发出提示。 | `number` | `0` |
| `showTags` | 多选时是否以标签（`Tag`）形式展示已选项；设为 `false` 时以分隔文本汇总展示。 | `boolean` | `true` |
| `maxTagCount` | 多选最多可见的标签数量，`0` 表示不限制。应为非负整数，无效值会在开发环境发出提示。 | `number` | `0` |
| `tagNowrap` | 多选标签列表是否禁止换行。 | `boolean` | `false` |
| `separator` | 纯文本汇总展示多个已选项时的连接分隔符。 | `string` | `','` |
| `formatLabel` | 将选项对象格式化为纯文本摘要字符串。 | `(data: SelectOptionData) => string` | - |
| `defaultActiveFirstOption` | 打开菜单时是否默认高亮第一项可用选项。列表更新后，若当前高亮项被移除或禁用，第一项可用选项会自动高亮并滚入视口；若当前高亮项仍可用，会保留高亮并在用户手动操作列表前确保其可见。 | `boolean` | `true` |
| `virtualListProps` | 传入配置后启用虚拟滚动列表。 | `ListVirtualListProps<OptionEntry>` | - |
| `scrollbar` | 控制普通列表的自定义滚动条开关或透传 `Scrollbar` 配置。 | `boolean \| ListScrollbarProps` | `true` |
| `triggerProps` | 直排下拉菜单的底层 `Trigger` 配置。可用 `SelectTriggerOptions` 校验嵌套配置，展开和禁用状态始终由 `Select` 管理。嵌套配置中的 `autoFitPopupWidth` 和 `unmountOnClose` 优先于对应顶层属性。 | `Partial<TriggerProps>` (`SelectTriggerOptions`) | - |
| `popupContainer` | 菜单或延迟编辑弹层的挂载容器。顶层 `popupContainer` 已定义时（包括 `false`）优先于 `triggerProps.popupContainer`。 | `string \| HTMLElement \| false` | - |
| `autoFitPopupWidth` | 直排下拉菜单宽度是否自动跟随字段宽度。 | `boolean` | `true` |
| `unmountOnClose` | 直排下拉菜单关闭后是否卸载弹层 DOM 内容。 | `boolean` | `false` |

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `size` | 字段尺寸（省略时继承表单或 `ConfigProvider` 设置）。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 字段边框与底色外观变体。 | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `placeholder` | 未选择时的占位提示文本。 | `string` | - |
| `hint` | 是否启用浮动占位提示样式。 | `boolean` | `false` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `textAlign` | 字段内文本对齐方式。 | `'left' \| 'center' \| 'right'` | - |
| `loading` | 是否显示加载状态。 | `boolean` | `false` |
| `loadingMode` | 字段加载指示模式。 | `'default' \| 'line'` | `'default'` |
| `showHeaderOnEmpty` | 结果列表为空时是否仍然显示下拉头部 `header`。 | `boolean` | `false` |
| `showFooterOnEmpty` | 结果列表为空时是否仍然显示下拉底部 `footer`。 | `boolean` | `false` |

### Select Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `prefix` | `ReactNode` | 字段前置插槽内容。 |
| `suffix` | `ReactNode` | 字段后置插槽内容。 |
| `loadingIcon` | `ReactNode` | 自定义加载状态图标。 |
| `header` | `ReactNode` | 下拉列表顶部自定义内容。 |
| `footer` | `ReactNode` | 下拉列表底部自定义内容。 |
| `renderRead` | `(scope: { value: SelectValue; text: string }) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |
| `renderOption` | `(option: SelectOptionData) => ReactNode` | 自定义下拉候选行内容。候选项中通过 Portal 渲染到列表之外的外部操作会保留自身焦点，不会误选中候选项。 |
| `renderLabel` | `(data: SelectOptionData) => ReactNode` | 自定义已选项标签或字段回显节点内容。 |
| `renderTrigger` | `(scope: { value: SelectValue; text: string; open: boolean; buttonProps: ButtonHTMLAttributes<HTMLButtonElement> & { ref: Ref<HTMLButtonElement> } }) => ReactNode` | 自定义直排触发器按钮，需将回调提供的 `buttonProps` 展开绑定到自定义触发按钮上。 |
| `renderSelected` | `() => ReactNode` | 自定义字段内已选值区域的整体展示内容。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清除按钮内容，需将回调提供的 `buttonProps` 展开绑定到自定义清除按钮上。 |
| `renderArrowIcon` | `(scope: { focus: boolean; menuOpen: boolean }) => ReactNode` | 自定义下拉箭头图标，接收字段聚焦与菜单打开状态。 |
| `renderSearchIcon` | `() => ReactNode` | 自定义可搜索状态下的搜索图标。 |
| `renderEmpty` | `() => ReactNode` | 自定义无匹配结果时的空状态内容。 |
| `children` | `ReactNode` | 声明式传入 `Select.Option`（`Option`）和 `Select.OptGroup`（`Optgroup`）。 |

### Select Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: SelectValue) => void` | 选择值正式提交时触发。直接编辑模式下，若选择回调关闭并重新打开列表，新列表会保持打开并使用本次的搜索词。 |
| `onChange` | `(value: SelectValue, event: Event) => void` | 选择值正式提交时在 `onValueChange` 之后触发，并同时传入触发本次提交的原生事件。直接编辑模式下若回调关闭并重开列表，新列表保持打开并使用本次的搜索词。 |
| `onOpenChange` | `(value: boolean) => void` | 下拉菜单或延迟编辑器展开状态变化时触发。 |
| `onInputValueChange` | `(value: string) => void` | 搜索框输入词实时变化时触发。 |
| `onSearch` | `(query: string) => void` | 防抖延迟后执行搜索时触发。 |
| `onLoadError` | `(error: unknown) => void` | 远程选项加载函数抛出异常或被拒绝时触发。 |
| `onClear` | `(event: Event) => void` | 点击清除按钮执行清空时触发。 |
| `onRemove` | `(value: SelectOptionValue \| undefined) => void` | 多选模式下移除单个已选标签或选项时触发。 |
| `onExceedLimit` | `(value: SelectOptionValue \| undefined, event: Event) => void` | 多选达到 `limit` 上限后继续尝试选择新项时触发。 |
| `onFocus` | `(event: React.FocusEvent<HTMLInputElement>) => void` | 字段获得焦点时触发。 |
| `onBlur` | `(event: React.FocusEvent<HTMLInputElement>) => void` | 字段失去焦点时触发。 |
| `onKeyDown` | `(event: React.KeyboardEvent<HTMLInputElement>) => void` | 监听字段键盘按下事件。方向键从当前最新高亮项继续移动并跳过禁用项；连续按键时，`Enter` 确认最后一个高亮项。`onKeyDown` 同步替换同一 `key` 的高亮项时，`Enter` 使用最新选项值；若高亮项被移除，需再次按 `Enter` 才会选择新的高亮项。 |
| `onDropdownScroll` | `(event: Event) => void` | 下拉列表滚动时触发。 |
| `onDropdownReachBottom` | `(event: Event) => void` | 下拉列表滚动触底时触发。 |

### Select Methods

通过 `ref` 获取 `SelectInstance` 命令式实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦选择器输入域或触发按钮。 |
| `blur` | `() => void` | 移除选择器焦点。 |
| `refresh` | `() => Promise<void>` | 异步重新加载远程选项（所在原生 `fieldset` 处于禁用期间调用不会发出请求）。 |

### SelectOption Props

可通过 `Select.Option` 或具名导出的 `Option` 使用。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 选项值；省略时回退使用 `label`。 | `SelectOptionValue` | - |
| `label` | 选项纯文本文案，用于搜索匹配与默认回显。 | `string` | - |
| `disabled` | 是否禁用该选项。 | `boolean` | `false` |
| `tagProps` | 多选回显该选项时透传给 `Tag` 组件的属性。 | `TagProps` | - |
| `index` | 指定声明式选项的键盘导航顺序（支持跨分组排序）；下拉菜单中的视觉行仍按声明顺序展示。 | `number` | - |

### SelectOption Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `icon` | `ReactNode` | 选项前置图标内容。 |
| `suffix` | `ReactNode` | 选项后置内容。 |
| `children` | `ReactNode \| ((scope: { selected: boolean }) => ReactNode)` | 自定义选项主体内容，支持静态节点或接收 `{ selected }` 的渲染函数（使用渲染函数时请搭配纯文本 `label` 支持搜索）。 |

### SelectOption Methods

`ref`（类型为 `OptionInstance`）指向原生的 `HTMLLIElement`（`<li>`）元素。

### SelectOptGroup Props

可通过 `Select.OptGroup` 或具名导出的 `Optgroup` 使用。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `label` | 分组纯文本标题。 | `string` | - |

### SelectOptGroup Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderLabel` | `() => ReactNode` | 自定义分组标题渲染函数，优先于 `label` 显示。 |
| `children` | `ReactNode` | 该分组下声明的 `Select.Option` 子项列表。 |

### SelectOptGroup Methods

`ref`（类型为 `OptgroupInstance`）指向原生的 `HTMLLIElement`（`<li>`）元素。

## Types

```ts
import {
  Select,
  Option,
  Optgroup,
  type OptgroupInstance,
  type OptgroupProps,
  type OptionInstance,
  type OptionProps,
  type OptionSearchField,
  type SelectEditMode,
  type SelectEmits,
  type SelectEmptyValue,
  type SelectExpose,
  type SelectFieldNames,
  type SelectFilterOption,
  type SelectInstance,
  type SelectOption,
  type SelectOptionData,
  type SelectOptionGroup,
  type SelectOptionsLoader,
  type SelectOptionTagProps,
  type SelectProps,
  type SelectSlots,
  type SelectTriggerOptions,
} from '@cedar-design/ui-react'
```

```ts
export type SelectEmptyValue = SelectValue | (() => SelectValue)
export type OptionSearchField = "label" | "value"
export type SelectOptionTagProps = TagProps
export type SelectOption = string | number | boolean | SelectOptionData | SelectOptionGroup
export type SelectFieldNames = Partial<Record<"value" | "label" | "disabled" | "tagProps" | "render", string>>
export type SelectFilterOption = boolean | ((query: string, option: SelectOptionData) => boolean)
export type SelectEditMode = NonNullable<SelectProps["editMode"]>
export type OptionInstance = HTMLLIElement
export type OptgroupInstance = HTMLLIElement
export type SelectOptionsLoader = OptionsLoader<SelectOption>
```

## 函数属性加载候选

可直接向 `options` 传入 `(query, { signal }) => ...` 加载函数，无需额外搭配外部异步数据 Hook。`options` 同时继续支持静态数组，显式传入数组（包括 `[]`）时按本地数据源处理。组件内部自动管理加载状态、过期结果隔离与 `AbortSignal` 请求取消；异常通过 `onLoadError` 回调上报，可通过实例 `ref` 上的 `refresh()` 重试。业务加载函数也可只接收 `query` 并省略第二个上下文参数。

`filterable` 控制是否允许用户输入搜索词；`filterOption` 仅控制本地候选匹配，从不发起远程请求。传入 `options` 加载函数时默认不再对远程结果做本地二次过滤；传入静态数组时默认启用本地匹配，大多数场景无需手动配置 `filterOption`。

```tsx
<Select value={value} onValueChange={setValue} options={loadOptions} filterable />
```

单选模式下，`emptyValue` 可显式设为 `null`（或 `() => null`），清空时原样产出 `null`；省略时保留默认空值。界面将 `null` 显示为空状态，且不会把普通搜索输入的空字符串转为 `null`。在需要确认的延迟编辑弹层（`needConfirm`）中，清空会先更新草稿并在点击确认后提交；无需确认时清空直接提交。

可取消的异步守卫（如 `beforeCommit`）统一采用 `(payload, done, context)` 签名：提交与切换的 `payload` 为 `{ value, previousValue }`，`context` 提供 `signal`（`AbortSignal`）及可选触发源 `event`。守卫可返回 `boolean` 或 `Promise<boolean | void>`，也可调用 `done()` / `done(false)`；同步返回 `void` 时等待 `done` 回调，`Promise<void>` 兑现视为放行，同一次检查仅首次完成结果生效。等待期间组件自动管理按钮加载与禁用态，取消后过期结果自动失效，不向外暴露内部操作按钮的 DOM 引用。

实例 `ref` 上的 `focus()` 在直接模式（`editMode="direct"`）下聚焦内部原生输入或触发按钮；延迟编辑模式下若弹层处于收起态则聚焦字段触发器而不自动打开弹层，弹层已打开时则聚焦当前编辑器输入控件。`blur()` 使当前聚焦输入或编辑器失焦，不会重新打开弹层或模拟选中。

公开实例类型 `SelectInstance` / `SelectExpose`（以及人员选择器对应的 `PeopleSelectInstance` / `PeopleSelectExpose`）均可从根入口与对应组件子入口导入。`refresh()` 返回 `Promise<void>`，用于在 `options` 为加载函数时按当前查询重读远程候选，不代表外部表单保存或业务提交完成。`SelectEditMode` 在根入口与 `select` 子入口一致导出。

### 加载期间的选择动作

当手动传入 `loading={true}` 或当前异步 `options` 请求尚未完成时，选择字段会保留已有选值，并暂停新选项激活、一键清空与多选标签移除；被拦截的交互不会触发业务事件，也不会更新选值模型。搜索框在此期间仍可继续键入新查询词（组件不会因此改写 `disabled` 或 `readOnly`；若需禁止输入搜索词请显式设置 `disabled` / `readOnly`）。

延迟编辑弹层在加载期间会暂停弹层内的清空与确认提交，但仍允许取消或关闭弹层；待手动 `loading` 与远程请求均结束后，各项选择操作按常规规则恢复，并继续遵循选项级 `disabled` 约束。（`Input`、`AutoComplete` 等自由文本组件在 `loading` 期间仍允许文本编辑与清空，不套用纯选择字段的锁定规则。）

业务扩展字段可通过对象形态的 `value` 或 `options` 选项记录传递。多选模式下，`emptyValue` 仅支持数组、`null` / `undefined` 或 `emptyValues` 中声明的空值；工厂函数仅在实际可执行清空且无禁用保留项时调用，若产出其他非法标量会在开发环境输出警告并安全回退为 `[]`，不会向受控或非受控模型写入非法标量。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-select-popup-backdrop-filter` | `var(--c-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--c-select-popup-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-select-popup-border-color` | `var(--c-sys-popup-border-color)` | `border`, `border-bottom`, `border-top` |
| `--c-select-popup-border-radius` | `var(--c-sys-popup-border-radius)` | `border-radius` |
| `--c-select-popup-border-width` | `var(--c-sys-popup-border-width)` | `border` |
| `--c-select-popup-box-shadow` | `var(--c-sys-popup-shadow)` | `box-shadow` |
| `--c-select-popup-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-select-popup-group-title-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-select-popup-group-title-height` | `20px` | `line-height` |
| `--c-select-popup-group-title-padding-horizontal` | `var(--c-select-popup-option-padding-horizontal)` | `padding` |
| `--c-select-popup-group-title-padding-top` | `var(--c-sys-space-4)` | `margin-top` |
| `--c-select-popup-group-title-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-select-popup-loading-min-height` | `50px` | `min-height` |
| `--c-select-popup-max-height` | `200px` | `max-height` |
| `--c-select-popup-option-background-color` | `transparent` | `background-color` |
| `--c-select-popup-option-background-color-disabled` | `transparent` | `background-color` |
| `--c-select-popup-option-background-color-hover` | `var(--c-sys-option-background-color-hover)` | `background-color` |
| `--c-select-popup-option-background-color-selected` | `var(--c-sys-option-background-color-selected)` | `background`, `background-color` |
| `--c-select-popup-option-background-color-selected-hover` | `var(--c-sys-option-background-color-selected)` | `background`, `background-color` |
| `--c-select-popup-option-border-radius` | `var(--c-sys-option-border-radius)` | `border-radius` |
| `--c-select-popup-option-check-color` | `var(--c-sys-color-content-accent)` | `color` |
| `--c-select-popup-option-check-gap` | `var(--c-sys-space-4)` | `margin-inline-start` |
| `--c-select-popup-option-check-size` | `var(--c-sys-font-size-md)` | `height`, `width` |
| `--c-select-popup-option-font-weight-selected` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-select-popup-option-height` | `36px` | `line-height`, `min-height` |
| `--c-select-popup-option-icon-margin-right` | `var(--c-sys-space-4)` | `margin-inline-end` |
| `--c-select-popup-option-padding-horizontal` | `var(--c-sys-space-4)` | `padding`, `padding-inline` |
| `--c-select-popup-option-suffix-icon-margin-left` | `var(--c-sys-space-5)` | `margin-inline-start` |
| `--c-select-popup-option-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-select-popup-option-text-color-disabled` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-select-popup-option-text-color-hover` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-select-popup-option-text-color-selected` | `var(--c-sys-color-action-primary)` | `color` |
| `--c-select-popup-padding-horizontal` | `0` | `padding-inline`, `padding-inline-end`, `padding-inline-start` |
| `--c-select-popup-padding-vertical` | `var(--c-sys-space-2)` | `padding`, `padding-block`, `padding-block-end`, `padding-block-start` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-select-popup-border-color: var(--c-sys-popup-border-color);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
