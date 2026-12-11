## Select API

从 `@cedar-design/ui-react/select` 导入 `Select`（以及声明式子组件 `Select.Option` / `Option`、`Select.OptGroup` / `Optgroup`）与 `SelectProps`、`SelectInstance` 类型。按需加载样式时导入 `@cedar-design/ui-react/select/style`。

### Select 值与编辑方式

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `SelectValue` | - | 受控选值，配合 `onValueChange` 管理。数字与字符串保留各自的独立标识；对象值可通过 `fieldNames.value` 指定的键匹配。 |
| `defaultValue` | `SelectValue` | 单选 `''`；多选 `[]` | 非受控模式的初始选值。单选初值为空字符串 `''`，多选使用数组且初值为空数组 `[]`。 |
| `multiple` | `boolean` | `false` | 是否开启多选模式。 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 编辑方式。默认为打开锚定列表的 `'direct'`；设置 `'click'` 或 `'dblclick'` 启用弹层延迟编辑。 |
| `needConfirm` | `boolean` | - | 延迟编辑时是否需要点击确认才提交。多选延迟编辑默认需要确认，可通过 `needConfirm` 显式调整。清空后新增选项时，会根据最新草稿检查选择上限。 |
| `beforeCommit` | `(payload: { value: SelectValue; previousValue: SelectValue }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | - | 延迟编辑提交前的守卫检查。可返回布尔值、Promise，或在回调中调用 `done`。检查未通过时保留已提交的值。`context.event` 是发起本次提交的选项激活、清空或确认事件。 |
| `open` | `boolean` | - | 受控控制下拉列表或延迟编辑器的打开状态，配合 `onOpenChange` 使用。直接编辑时，关闭请求会立即停止旧候选响应；父组件保持受控列表打开时，后续仍可正常选择。 |
| `defaultOpen` | `boolean` | `false` | 非受控模式下列表或延迟编辑器的初始打开状态。 |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | 触发打开列表或编辑器的目标区域；设为 `'icon'` 后可仅从字段图标打开。 |
| `disabled` | `boolean` | - | 禁用组件交互（省略时继承表单设置）。原生 `fieldset` 禁用时会关闭直输 `Select` 的菜单，即使菜单挂载在字段组外；首个 `legend` 内的 `Select` 仍可操作。直输和弹层编辑在 `fieldset` 禁用时都会取消排队中的查询，并中止尚未完成的选项请求；字段组禁用期间调用 `refresh()` 不会发出请求。 |
| `readOnly` | `boolean` | - | 设为只读状态（省略时继承表单设置）。 |
| `readPretty` | `boolean` | - | 是否展示纯阅读态视图（省略时继承表单设置）。可通过 `renderRead` 自定义阅读态内容。 |
| `emptyText` | `string` | `'-'` | 阅读态下值为空时展示的占位文案（省略时继承表单设置或使用 `'-'`）。 |
| `clearable` | `boolean` | `true` | 是否允许一键清除已选值。清除多选时会保留禁用的已选项；清空回调在执行期间动态禁用已选项时，也会保留这些项。 |
| `emptyValue` | `SelectValue \| (() => SelectValue)` | - | 指定清除操作后的目标值或取值函数。直输模式下，如果该函数同步替换选值、锁定或卸载字段，本次清除取消。多选模式下无效的非数组标量清除值会回退为 `[]`，并在开发环境发出警告提示。 |
| `emptyValues` | `readonly unknown[]` | - | 指定哪些取值在表单校验和阅读态中视为未选空值（省略时继承表单设置）。 |

直输模式下，组合框和自定义触发器接收传入的 `aria-activedescendant`。JavaScript 调用方可传 `null` 清除该属性并保留与列表的关联；省略该属性或传入 `undefined` 时，恢复跟踪内置列表中的活动选项。

### Select 选项与搜索

可搜索的点击编辑弹层提供**清空搜索**按钮。清空后焦点回到搜索框，已选值会保留。远程加载时，空查询会替换等待发送的搜索词。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `options` | `readonly SelectOption[] \| SelectOptionsLoader` | - | 可提供基础值、选项对象（含 `value`、`label`、`disabled`、`tagProps`、`render(selected)`）和分组对象（含 `isGroup: true`、`label`、`options`）组成的数组，或远程加载函数 `(query, { signal }) => readonly SelectOption[] \| Promise<readonly SelectOption[]>`。 |
| `fieldNames` | `Partial<Record<'value' \| 'label' \| 'disabled' \| 'tagProps' \| 'render', string>>` | - | 将 `value`、`label`、`disabled`、`tagProps`、`render` 映射到业务选项对象的自定义字段名。 |
| `filterable` | `boolean \| { retainInputValue?: boolean }` | 单选 `false`；多选 `true` | 是否可搜索过滤（多选默认开启）。传入对象并设置 `retainInputValue: true` 可在直排菜单关闭后保留搜索词。 |
| `inputValue` | `string` | - | 受控的搜索词文本，配合 `onInputValueChange` 管理。 |
| `defaultInputValue` | `string` | `''` | 非受控模式的初始搜索词。 |
| `filterOption` | `boolean \| ((query: string, option: SelectOptionData) => boolean)` | - | 本地过滤策略。静态选项默认启用本地过滤；可传 `false` 关闭本地过滤，或传入自定义谓词函数。 |
| `caseSensitive` | `boolean` | `false` | 本地默认过滤匹配时是否区分大小写。 |
| `searchFields` | `readonly ('label' \| 'value')[]` | `['label']` | 本地默认过滤匹配的字段列表，默认匹配标签；将 `'value'` 加入数组可同时匹配选项值。 |
| `searchDelay` | `number` | `500` | 搜索通知（`onSearch`）及远程加载查询的防抖延迟毫秒数。应为有限非负数，无效值会在开发环境发出提示。 |
| `creatable` | `boolean` | `false` | 是否允许根据当前搜索词动态提供新选项。 |
| `fallbackOption` | `boolean \| ((value: SelectOptionValue) => SelectOptionData)` | `true` | 为当前选项列表中缺失的已选值保留或构造回退选项对象，可传函数 `(value) => SelectOptionData` 自定义回退项。 |
| `showExtraOptions` | `boolean` | `true` | 控制下拉列表中是否展示由 `creatable` 或 `fallbackOption` 生成的补充选项。 |
| `limit` | `number` | `0` | 多选允许选择的最大数量，`0` 表示不限制。应为非负整数，无效值会在开发环境发出提示。 |
| `showTags` | `boolean` | `true` | 多选时是否以标签（`Tag`）形式展示已选项；设为 `false` 时以分隔文本汇总展示。 |
| `maxTagCount` | `number` | `0` | 多选最多可见的标签数量，`0` 表示不限制。应为非负整数，无效值会在开发环境发出提示。 |
| `tagNowrap` | `boolean` | `false` | 多选标签列表是否禁止换行。 |
| `separator` | `string` | `','` | 纯文本汇总展示多个已选项时的连接分隔符。 |
| `formatLabel` | `(data: SelectOptionData) => string` | - | 将选项对象格式化为纯文本摘要字符串。 |
| `defaultActiveFirstOption` | `boolean` | `true` | 打开菜单时是否默认高亮第一项可用选项。列表更新后，若当前高亮项被移除或禁用，第一项可用选项会自动高亮并滚入视口；若当前高亮项仍可用，会保留高亮并在用户手动操作列表前确保其可见。 |
| `virtualListProps` | `ListVirtualListProps<OptionEntry>` | - | 传入配置后启用虚拟滚动列表。 |
| `scrollbar` | `boolean \| ListScrollbarProps` | `true` | 控制普通列表的自定义滚动条开关或透传 `Scrollbar` 配置。 |
| `triggerProps` | `Partial<TriggerProps>` (`SelectTriggerOptions`) | - | 直排下拉菜单的底层 `Trigger` 配置。可用 `SelectTriggerOptions` 校验嵌套配置，展开和禁用状态始终由 `Select` 管理。嵌套配置中的 `autoFitPopupWidth` 和 `unmountOnClose` 优先于对应顶层属性。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 菜单或延迟编辑弹层的挂载容器。顶层 `popupContainer` 已定义时（包括 `false`）优先于 `triggerProps.popupContainer`。 |
| `autoFitPopupWidth` | `boolean` | `true` | 直排下拉菜单宽度是否自动跟随字段宽度。 |
| `unmountOnClose` | `boolean` | `false` | 直排下拉菜单关闭后是否卸载弹层 DOM 内容。 |

### Select 外观与布局

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 字段尺寸（省略时继承表单或 `ConfigProvider` 设置）。 |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | 字段边框与底色外观变体。 |
| `placeholder` | `string` | - | 未选择时的占位提示文本。 |
| `hint` | `boolean` | `false` | 是否启用浮动占位提示样式。 |
| `line` | `boolean` | `true` | 是否显示底部装饰线。 |
| `error` | `boolean` | - | 是否显示错误校验状态（省略时继承表单字段校验状态）。 |
| `textAlign` | `'left' \| 'center' \| 'right'` | - | 字段内文本对齐方式。 |
| `textColor` | `string` | - | 字段文本自定义颜色。 |
| `focusColor` | `string` | - | 字段聚焦态强调色。 |
| `blurColor` | `string` | - | 字段非聚焦态边框或线条颜色。 |
| `loading` | `boolean` | `false` | 是否显示加载状态。 |
| `loadingMode` | `'default' \| 'line'` | `'default'` | 字段加载指示模式。 |
| `showHeaderOnEmpty` | `boolean` | `false` | 结果列表为空时是否仍然显示下拉头部 `header`。 |
| `showFooterOnEmpty` | `boolean` | `false` | 结果列表为空时是否仍然显示下拉底部 `footer`。 |

### Select 渲染属性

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

### Select 事件回调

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

### Select 实例方法

通过 `ref` 获取 `SelectInstance` 命令式实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦选择器输入域或触发按钮。 |
| `blur` | `() => void` | 移除选择器焦点。 |
| `refresh` | `() => Promise<void>` | 异步重新加载远程选项（所在原生 `fieldset` 处于禁用期间调用不会发出请求）。 |

### Select.Option 属性

可通过 `Select.Option` 或具名导出的 `Option` 使用。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `SelectOptionValue` | - | 选项值；省略时回退使用 `label`。 |
| `label` | `string` | - | 选项纯文本文案，用于搜索匹配与默认回显。 |
| `disabled` | `boolean` | `false` | 是否禁用该选项。 |
| `tagProps` | `TagProps` | - | 多选回显该选项时透传给 `Tag` 组件的属性。 |
| `index` | `number` | - | 指定声明式选项的键盘导航顺序（支持跨分组排序）；下拉菜单中的视觉行仍按声明顺序展示。 |

### Select.Option 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `icon` | `ReactNode` | 选项前置图标内容。 |
| `suffix` | `ReactNode` | 选项后置内容。 |
| `children` | `ReactNode \| ((scope: { selected: boolean }) => ReactNode)` | 自定义选项主体内容，支持静态节点或接收 `{ selected }` 的渲染函数（使用渲染函数时请搭配纯文本 `label` 支持搜索）。 |

### Select.Option 实例引用

`ref`（类型为 `OptionInstance`）指向原生的 `HTMLLIElement`（`<li>`）元素。

### Select.OptGroup 属性

可通过 `Select.OptGroup` 或具名导出的 `Optgroup` 使用。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `label` | `string` | - | 分组纯文本标题。 |

### Select.OptGroup 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderLabel` | `() => ReactNode` | 自定义分组标题渲染函数，优先于 `label` 显示。 |
| `children` | `ReactNode` | 该分组下声明的 `Select.Option` 子项列表。 |

### Select.OptGroup 实例引用

`ref`（类型为 `OptgroupInstance`）指向原生的 `HTMLLIElement`（`<li>`）元素。
