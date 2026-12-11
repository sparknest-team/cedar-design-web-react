## AutoComplete API

从 `@cedar-design/ui-react/auto-complete` 导入 `AutoComplete`、`AutoCompleteProps` 和 `AutoCompleteInstance`。样式入口为 `@cedar-design/ui-react/auto-complete/style`。

原生表单重置在直接编辑模式下会恢复非受控初始值（受控模式保留受控值），关闭候选并替换旧的远程查询，且不会触发搜索或值变更回调。

原生 `fieldset` 禁用字段组时会关闭直输候选（包括挂载在字段组外的候选），同时在直输和弹层编辑中取消排队中的搜索并中止尚未完成的候选请求；重新启用后可按方向键重新打开候选列表，首个 `legend` 内的字段遵循原生例外仍可操作。字段组禁用期间调用 `refresh()` 不会发出请求。

### AutoComplete 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string \| null` | - | 受控输入值。 |
| `defaultValue` | `string` | `""` | 非受控初始输入值。 |
| `options` | `readonly AutoCompleteEntry[] \| ((query: string, context: { signal: AbortSignal }) => AutoCompleteEntry[] \| Promise<AutoCompleteEntry[]>)` | - | 本地候选数组，或接收查询词与 `signal` 的异步候选加载函数。 |
| `fieldNames` | `AutoCompleteFieldNames` | - | 映射候选项中的 `value`、`label`、`disabled`、`render` 等字段名。 |
| `filterOption` | `boolean \| ((query: string, raw: AutoCompleteOptionData) => boolean)` | - | 自定义候选匹配规则，传 `false` 关闭本地过滤。默认本地数组开启过滤，加载函数关闭本地二次过滤。 |
| `searchFields` | `readonly ('label' \| 'value')[]` | `['label']` | 内置本地匹配检查的候选字段列表。 |
| `caseSensitive` | `boolean` | `false` | 内置本地过滤是否区分大小写；自定义 `filterOption` 函数优先。 |
| `searchDelay` | `number` | `250` | 搜索触发的防抖延时（毫秒）。 |
| `shouldOpen` | `(text: string) => boolean` | `(text) => text.length > 0` | 根据当前文本判断候选面板是否允许展开。直接编辑模式下，按 `Escape`、`Tab` 或移开焦点会关闭候选，已关闭的候选不会被随后到达的按键或点击选中；按方向键可重新打开候选列表。 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | - | 编辑模式；未指定时继承 `FormItem` / `Form`，默认 `'direct'`。设为 `'click'` 或 `'dblclick'` 启用延迟弹层编辑。 |
| `open` | `boolean` | - | 受控展开状态（直接模式下控制候选菜单，延迟编辑模式下控制弹层编辑器）。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始展开状态。 |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | 打开面板的点击触发区域。 |
| `needConfirm` | `boolean` | - | 延迟编辑模式下，是否要求显式确认才提交候选。关闭编辑器时，来自该次编辑会话的后续输入、清空和候选选择事件都会被丢弃；关闭后重新打开远程编辑器会恢复初始查询，上一个草稿的请求结果不会覆盖重开后的候选。 |
| `beforeCommit` | `BeforeFieldCommit<string \| null>` | - | 延迟编辑提交前的守卫，可返回布尔值、`Promise` 或调用 `done`，并可通过 `context.signal` 处理取消。 |
| `popupContainer` | `string \| HTMLElement \| (() => HTMLElement \| null \| undefined) \| false` | - | 浮层或延迟编辑器的挂载目标；传 `false` 时原地渲染。 |
| `triggerProps` | `TriggerProps` | - | 直排候选浮层的 `Trigger` 透传配置（可用 `AutoCompleteTriggerOptions` 约束类型）。 |
| `virtualListProps` | `VirtualListProps` | - | 候选下拉列表的虚拟滚动配置。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | 控件尺寸；未设置时依次继承 `InputGroup`、`FormItem`、`ConfigProvider`，默认 `'md'`。 |
| `variant` | `'filled' \| 'outline' \| 'standard'` | - | 字段外观变体；未设置时继承 `InputGroup`，默认 `'outline'`。 |
| `disabled` | `boolean` | - | 是否禁用；未设置时继承分组或表单状态。 |
| `readOnly` | `boolean` | - | 是否只读；未设置时继承分组或表单状态。 |
| `readPretty` | `boolean` | - | 是否启用纯阅读态展示；未设置时继承表单状态。 |
| `error` | `boolean` | - | 是否展示错误状态外观。 |
| `placeholder` | `string` | - | 输入框占位提示文本。 |
| `clearable` | `boolean` | - | 是否在可编辑且非空时显示清空按钮。 |
| `emptyValue` | `string \| null \| (() => string \| null)` | - | 清空操作产出的覆盖值。 |
| `emptyValues` | `readonly unknown[]` | - | 判定为空值的列表，整体覆盖从表单继承的空值规则。 |
| `emptyText` | `string` | `'-'` | 阅读态下空值的占位文案。 |
| `loading` | `boolean` | `false` | 是否显示等待状态；远程候选加载期间也会自动进入忙碌反馈。 |
| `loadingMode` | `'default' \| 'line'` | `'default'` | 加载指示样式，支持行内指示器或底部进度线。 |
| `hint` | `boolean` | - | 是否启用浮动占位提示。 |
| `line` | `boolean` | `true` | 是否显示聚焦底线。 |
| `textColor` | `string` | - | 自定义输入文字颜色。 |
| `focusColor` | `string` | - | 自定义聚焦态颜色。 |
| `blurColor` | `string` | - | 自定义失焦态颜色。 |
| `maxLength` | `number \| { length: number; errorOnly?: boolean }` | - | 最大字符长度限制；选中候选时同样按此规则与分词函数规范化文本。 |
| `showWordLimit` | `boolean` | - | 是否显示字数统计。 |
| `wordLength` | `(value: string) => number` | - | 自定义字符计数函数。 |
| `wordSlice` | `(value: string, maxLength: number) => string` | - | 配合 `wordLength` 使用的自定义截断函数。 |
| `enterKeyHint` | `HTMLAttributes<HTMLInputElement>['enterKeyHint']` | - | 软键盘回车键提示。 |
| `ariaLabel` | `string` | - | 字段可访问名称。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderOption` | `(option: AutoCompleteOptionInfo) => ReactNode` | 自定义单个候选项的渲染内容。 |
| `renderEmpty` | `() => ReactNode` | 无匹配候选时的自定义空态内容。 |
| `footer` | `ReactNode` | 候选下拉列表底部自定义内容。 |
| `prefix` | `ReactNode` | 输入框前缀节点。 |
| `suffix` | `ReactNode` | 输入框后缀节点。 |
| `loadingIcon` | `ReactNode` | 自定义行内加载指示图标。 |
| `renderClearIcon` | `(scope: ClearIconScope) => ReactNode` | 自定义清空按钮渲染函数。 |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | 自定义阅读态（`readPretty`）展示内容，接收当前值与格式化后的空值回退文本。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | 输入或选择导致建议模型值更新时触发；延迟编辑模式下在确认提交后触发。 |
| `onInput` | `(value: string, event: Event) => void` | 原生文本输入变化时触发。 |
| `onChange` | `(value: string \| null, event: Event) => void` | 组件值变更时连同底层事件一起触发。 |
| `onCommit` | `(value: string \| null, event: Event) => void` | 值完成提交（如失焦、`Enter`、选中候选、清空或延迟草稿确认）时触发。 |
| `onSearch` | `(query: string, event: Event) => void` | 搜索查询触发时调用。 |
| `onSelect` | `(value: string, option: AutoCompleteOptionInfo, event: Event) => void` | 选中某个候选项时触发，接收规范化后的值、候选详情和触发事件。 |
| `onClear` | `(event: MouseEvent<HTMLElement>) => void` | 点击清空按钮时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 候选面板或延迟编辑器展开状态变化时触发。 |
| `onLoadError` | `(error: unknown) => void` | 异步候选加载函数抛出错误或被拒绝时触发。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | 在字段处理按键前接收事件。若回调替换了相同值下的高亮候选，`Enter` 会使用更新后的候选记录；若高亮候选消失，再按一次 `Enter` 可选择新的高亮项。输入法组词期间，`Enter` 保留原生的组词确认行为。 |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | 输入框获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | 输入框失去焦点时触发。 |
| `onDropdownScroll` | `(event: Event) => void` | 候选下拉列表滚动时触发。 |
| `onDropdownReachBottom` | `(event: Event) => void` | 候选下拉列表滚动触底时触发。 |

### 实例方法

通过 `ref`（类型 `AutoCompleteInstance`）调用以下方法。切换 `editMode` 后，先前保留的方法引用会继续作用于当前控件。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 使当前输入控件获得焦点。 |
| `blur` | `() => void` | 使当前输入控件失去焦点。 |
| `refresh` | `() => Promise<void>` | 立即按最新查询重新加载远程候选并替换排队中的搜索，在 `onSearch` 回调中调用同样有效；字段处于禁用的 `fieldset` 内时不会发起请求。 |
