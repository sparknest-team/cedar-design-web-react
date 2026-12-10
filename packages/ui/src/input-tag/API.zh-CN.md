## InputTag API

从 `@cedar-design/ui-react/input-tag` 导入 `InputTag`、`InputTagProps` 和 `InputTagInstance`。样式入口为 `@cedar-design/ui-react/input-tag/style`。

### InputTag 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `InputTagValue`（`InputTagItem \| InputTagItem[] \| null`） | - | 受控标签值，支持字符串、数字或 `TagData` 标签对象；多选模式下使用数组。 |
| `defaultValue` | `InputTagValue` | - | 非受控初始值（`multiple={true}` 默认 `[]`，单选默认 `null`）。 |
| `multiple` | `boolean` | `true` | 是否使用多标签数组模型。 |
| `inputValue` | `string` | - | 受控独立管理当前的输入或搜索词文本。 |
| `defaultInputValue` | `string` | `""` | 非受控初始输入文本。 |
| `retainInputValue` | `boolean \| { create?: boolean; blur?: boolean }` | `false` | 控制创建标签后或输入框失焦时是否保留当前输入文本。 |
| `uniqueValue` | `boolean` | `false` | 是否禁止添加重复的标签值。 |
| `maxTagCount` | `number` | `0` | 最多直接展示的可见标签数（非负整数）；仅折叠界面显示而不限制实际数据，`0` 表示不折叠。 |
| `tagNowrap` | `boolean` | `false` | 已选标签是否强制单行不换行展示。 |
| `clearable` | `boolean` | `false` | 是否显示清空按钮。 |
| `emptyValue` | `InputTagValue \| (() => InputTagValue)` | - | 清空后产出的值，支持由函数计算；若清空回调或工厂同步替换选值、锁定或移除字段，本次待执行的清空会取消。 |
| `emptyValues` | `readonly unknown[]` | - | 判定为空值的集合。 |
| `options` | `readonly InputTagOption[] \| InputTagOptionsLoader` | - | 本地候选选项数组，或接收查询词和 `AbortSignal` 的异步加载函数。禁用外层原生 `fieldset` 时，会取消排队中和进行中的搜索，且已失效的旧候选无法再被选中。 |
| `minSearchLength` | `number` | `1` | 触发候选搜索所需的最小字符数（非负整数）。 |
| `searchDelay` | `number` | `250` | 触发候选搜索的防抖延迟毫秒数（有限非负数）。 |
| `autoCommitSingle` | `boolean` | `false` | 当搜索结果仅剩唯一一项可用候选时是否自动提交选中。快速连按方向键会基于最新高亮项移动并跳过禁用项；候选面板关闭后，随后到达的 `Enter` 或点击不会选中已关闭的旧候选。 |
| `fieldNames` | `InputTagFieldNames` | - | 映射选项记录中的 `value`、`label`、`closable`、`disabled`、`tagProps` 字段名。 |
| `cachedOptions` | `ReadonlyMap<string \| number, TagData>` | - | 用于反查已选标签元数据的外部选项缓存表。 |
| `fallbackOption` | `(value: string \| number) => TagData \| null \| undefined` | - | 当前选项与缓存中均不存在某个已选值时，用于构造回退 `TagData` 的函数。 |
| `formatLabel` | `(data: TagData) => string` | - | 将 `TagData` 格式化为标签纯文本名称。 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 编辑模式；`'direct'` 直接原地编辑，`'click'` 与 `'dblclick'` 在弹层中编辑草稿并在确认后发布。候选列表在键盘导航时会自动滚动，候选展开期间也可直接确认已选标签；连续关闭多个标签时按各自点击的位置准确移除。取消弹层编辑后，已排队的输入、粘贴、按键以及选择、移除和清空操作都会被丢弃。 |
| `open` | `boolean` | - | 延迟编辑弹层的受控打开状态。 |
| `defaultOpen` | `boolean` | `false` | 延迟编辑弹层的非受控初始打开状态。 |
| `popupContainer` | `PopupContainer` | - | 延迟编辑弹层的挂载容器；传 `false` 原地渲染。 |
| `beforeCommit` | `CommitGuard<InputTagValue>` | - | 提交守卫，接收 `{ value, previousValue }`、`done` 和带 `signal` 的上下文，可同步返回、返回 `Promise` 或调用 `done` 决定是否放行。 |
| `readPretty` | `boolean` | - | 是否启用只读阅读态展示。 |
| `emptyText` | `string` | - | 阅读态下空值的回退展示文案。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | 字段尺寸。 |
| `variant` | `'filled' \| 'outline' \| 'standard'` | - | 字段外观变体。 |
| `hint` | `boolean` | - | 是否启用浮动占位提示。 |
| `line` | `boolean` | `true` | 是否显示聚焦底线。 |
| `error` | `boolean` | - | 是否显示错误状态外观。 |
| `loading` | `boolean` | `false` | 是否显示加载等待状态。 |
| `loadingMode` | `'default' \| 'line'` | `'default'` | 加载指示器模式。 |
| `textColor` | `string` | - | 自定义字段文字颜色。 |
| `focusColor` | `string` | - | 自定义聚焦态颜色。 |
| `blurColor` | `string` | - | 自定义失焦态颜色。 |
| `placeholder` | `string` | - | 输入框占位文本。 |
| `disabled` | `boolean` | - | 是否禁用字段；未设置时继承分组或表单状态。 |
| `readOnly` | `boolean` | - | 是否将字段设为只读；未设置时继承分组或表单状态。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderLabel` | `(data: TagData) => ReactNode` | 自定义单个已选标签内部的展示内容。 |
| `prefix` | `ReactNode` | 字段前侧装饰节点。 |
| `suffix` | `ReactNode` | 字段后侧装饰节点。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空图标按钮渲染函数。 |
| `renderRead` | `(scope: { value: InputTagValue; text: string }) => ReactNode` | 自定义阅读态（`readPretty`）展示内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: InputTagValue) => void` | 已提交的标签模型更新时触发。 |
| `onChange` | `(value: InputTagValue, event: Event) => void` | 标签模型更新时连同触发源原生事件一起通知。 |
| `onInputValueChange` | `(text: string, event: Event) => void` | 搜索或键入文本变化时触发。 |
| `onPressEnter` | `(text: string, event: KeyboardEvent) => void` | 按下 `Enter` 确认当前输入时触发。 |
| `onRemove` | `(value: string \| number \| undefined, event: Event) => void` | 删除某个已选标签时触发，接收被移除项的值与原生事件。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | 按键按下时触发。若在按键回调或确认回调中更新了候选列表，本次按键会使用最新候选记录；若原高亮项被移除，再按一次 `Enter` 可从当前候选中选择。 |
| `onClear` | `(event: Event) => void` | 点击清空按钮时触发。 |
| `onSearch` | `(query: string) => void` | 发起候选搜索查询时触发。 |
| `onLoadError` | `(error: unknown) => void` | 异步 `options` 加载函数抛出错误或被拒绝时触发。 |
| `onSelect` | `(value: string \| number, option: InputTagCandidate) => void` | 从候选列表中选中某项后触发，接收选中值与候选记录。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层打开状态请求变化时触发。 |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | 输入框获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | 输入框失去焦点时触发。 |

### 实例方法

通过 `ref`（类型 `InputTagInstance`，同时暴露只读 `inputRef: HTMLInputElement | undefined`）调用以下方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦输入框；在延迟编辑模式下收起时调用可请求打开编辑器。 |
| `blur` | `() => void` | 使当前输入框失去焦点。 |
