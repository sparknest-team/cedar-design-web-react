## Mention API

从 `@cedar-design/ui-react/mention` 导入 `Mention`、`MentionProps` 和 `MentionInstance`。样式入口为 `@cedar-design/ui-react/mention/style`。

原生 `fieldset` 禁用字段组时会关闭直输和弹层候选，并取消排队中或正在执行的候选请求；直输模式下保留已输入的文字，禁用期间调用 `refresh()` 不会发出请求，首个 `legend` 内的字段遵循原生例外仍可操作。

### Mention 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string \| null` | - | 受控管理完整的提及文本字符串或清空值。 |
| `defaultValue` | `string` | `""` | 非受控初始提及文本。 |
| `type` | `'input' \| 'textarea'` | `'input'` | 底层编辑控件形态（单行输入框或多行文本域）。 |
| `prefix` | `string \| string[]` | `'@'` | 触发提及查询的一个或多个前缀字符。 |
| `split` | `string` | `' '` | 普通文本模式下提及词前后的分隔字符。 |
| `atomic` | `boolean` | `false` | 是否以原子实体标记插入、高亮和整体编辑删除提及项。 |
| `fallbackOption` | `(value: MentionTokenValue) => { label?: string } \| null \| undefined` | - | 原子提及模式下当选项列表中缺失对应标签时，按原始标识 ID 提供回退显示名称。 |
| `options` | `MentionOptions`（`readonly SelectOption[] \| OptionsLoader<SelectOption>`） | - | 本地候选数组，或接收查询词和 `AbortSignal` 的异步加载函数。 |
| `searchDelay` | `number` | `0` | 搜索查询与异步加载的防抖延时（有限非负毫秒数）。 |
| `minSearchLength` | `number` | `0` | 触发提及候选查询所需的最小查询字符数（非负整数）。 |
| `autoCommitSingle` | `boolean` | `false` | 当搜索结果只有一个可用候选项且光标仍停留在当前查询位置时，是否自动将其插入文本。 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 编辑模式；弹层编辑器内的候选列表显示在输入框下方，支持在候选展开时直接确认草稿。取消弹层编辑后，已排队的文本操作不会触发搜索或改写草稿，紧随其后的按键或点击也不会选中旧候选。 |
| `open` | `boolean` | - | 延迟编辑弹层的受控打开状态。 |
| `defaultOpen` | `boolean` | `false` | 延迟编辑弹层的非受控初始打开状态。 |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | 延迟编辑触发点击区域。 |
| `popupContainer` | `PopupContainer` | - | 候选浮层或延迟编辑器的挂载目标；传 `false` 原地渲染。 |
| `beforeCommit` | `CommitGuard<string \| null>` | - | 延迟编辑提交前的守卫，可返回布尔值、`Promise` 或调用 `done`，并可通过 `context.signal` 取消工作。 |
| `readPretty` | `boolean` | - | 是否开启只读阅读态展示。 |
| `emptyText` | `string` | - | 阅读态下空值的回退占位文案。 |
| `emptyValues` | `readonly unknown[]` | - | 判定为空值的列表。 |
| `clearable` | `boolean` | `false` | 是否显示清空按钮。 |
| `emptyValue` | `string \| null \| (() => string \| null)` | - | 清空时写入的目标值。 |
| `disabled` | `boolean` | - | 是否禁用字段；未设置时继承表单状态。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 字段尺寸；省略时继承 `InputGroup` 或表单尺寸。 |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | 字段表面变体；省略时继承 `InputGroup`，默认回退到 `'outline'`。 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| `error` | `boolean` | - | 是否显式呈现错误状态；省略时继承表单校验状态。 |
| `readOnly` | `boolean` | - | 是否将字段设为只读；未设置时继承表单状态。 |
| `loading` | `boolean` | `false` | 是否显示加载状态。 |
| `placeholder` | `string` | - | 输入占位提示文本。 |
| `aria-label` | `string` | - | 字段无障碍名称。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderOption` | `(info: OptionInfo) => ReactNode` | 自定义候选下拉列表中每一行的展示内容。 |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | 自定义阅读态（`readPretty`）展示内容。 |
| `leading` | `ReactNode` | 字段前侧自定义装饰节点。 |
| `suffix` | `ReactNode` | 字段后侧自定义装饰节点。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮渲染函数。 |

### 事件回调

按 `Escape` 关闭候选面板时会保留当前已编辑的文本，后续键盘或指针操作只能提交属于当前活动查询的候选项。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | 提及文本更新或清空时触发，接收最新字符串或空值。 |
| `onChange` | `(value: string \| null) => void` | 与 `onValueChange` 同步触发，接收更新后的字符串或清空值。 |
| `onSearch` | `(text: string, prefix: string) => void` | 光标处触发提及搜索时调用，接收查询词与匹配的前缀。 |
| `onSelect` | `(value: OptionInfo['value']) => void` | 选中并插入某个候选项后触发，接收该候选的值。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | 按键按下时触发。按 `Enter` 时若回调同步更新了候选列表，会读取原高亮候选项的最新记录；若原候选项被移除或更新后将选中另一项，需再按一次 `Enter` 才会从更新后的列表中选择。输入法组词期间，`Enter` 保留原生的组词确认行为。 |
| `onLoadError` | `(error: unknown) => void` | 异步 `options` 加载失败时触发；若 `onLoadError` 自身抛错或返回被拒绝的 `Promise`，该异常会独立向宿主报告，不影响后续候选请求继续重试。 |
| `onClear` | `(event: Event) => void` | 点击清空按钮完成清除时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层打开状态请求变化时触发。 |
| `onFocus` | `(event: FocusEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | 输入控件获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | 输入控件失去焦点时触发。 |

### 实例方法

通过 `ref`（类型 `MentionInstance` / `MentionExpose`）调用以下方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦当前提及输入控件。 |
| `blur` | `() => void` | 使当前提及输入控件失去焦点。 |
| `refresh` | `() => Promise<void>` | 重新发起最近一次查询的异步候选加载（在候选列表关闭后也可调用重试；处于禁用的 `fieldset` 内时跳过请求）。 |
