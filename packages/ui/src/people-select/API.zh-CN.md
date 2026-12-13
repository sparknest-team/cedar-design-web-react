## PeopleSelect API

从 `@cedar-design/ui-react/people-select` 导入 `PeopleSelect`、`PeopleSelectProps` 和 `PeopleSelectInstance`。样式入口为 `@cedar-design/ui-react/people-select/style`。`PeopleSelectProps` 继承 `SelectProps` 的通用字段外观、交互属性与事件（不含 `fieldNames`、`creatable`）。

### 人员数据与选择

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string \| string[] \| null` | `-` | 受控人员标识（单选为字符串，多选为字符串数组）；受控模式以传入的 `value` 为准。 |
| `defaultValue` | `string \| string[] \| null` | 单选 `''`；多选 `[]` | 非受控初始选中值；非受控模式连续选择时会累积已选人员。 |
| `multiple` | `boolean` | `false` | 是否启用多选模式。 |
| `options` | `readonly PeopleSelectOption[] \| PeopleSelectOptionsLoader` | `-` | 人员选项数组，或接收 `(query, { signal })` 的异步加载函数。 |
| `filterable` | `boolean` | `true` | 是否启用搜索过滤。 |
| `filterOption` | `boolean \| ((query: string, option: SelectOptionData) => boolean)` | `-` | 自定义本地候选匹配规则；使用加载函数时远程结果默认由数据源过滤。 |
| `caseSensitive` | `boolean` | `false` | 内置本地匹配是否区分大小写。 |
| `searchFields` | `readonly ('label' \| 'value')[]` | `['label']` | 本地搜索匹配的字段列表。 |
| `searchDelay` | `number` | `500` | 搜索通知与加载函数请求的防抖毫秒数（有限非负数）。 |
| `fallbackOption` | `boolean \| ((value: string) => PeopleSelectOption)` | `true` | 配置人员目录缺少某个已选标识时的回退展示；可传布尔值或返回人员回退记录的函数。 |
| `label` | `string` | `''` | 单选在目录尚未包含对应人员时的回退展示名称。 |
| `defaultText` | `string` | `'-'` | 目录缺少已选标识且关闭回退选项时的默认展示文本。 |
| `clearable` | `boolean` | `false` | 是否允许清空已选人员。 |
| `emptyValue` | `PeopleSelectValue \| (() => PeopleSelectValue)` | `-` | 清空操作提交的值或返回值工厂。 |
| `emptyValues` | `readonly unknown[]` | `-` | 视为未选空值的列表，默认继承表单或 `[undefined, null, '']`。 |

### 展示与联系人操作

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `-` | 编辑模式，支持直接编辑或单击、双击弹层编辑，未指定时继承表单上下文。 |
| `needConfirm` | `boolean` | `-` | 延迟编辑模式下是否需要确认后才提交。 |
| `beforeCommit` | `BeforeFieldCommit` | `-` | 延迟编辑提交前的守卫，接收 `({ value, previousValue }, done, context)`；可返回布尔值、Promise 或调用 `done`，并可通过 `context.signal` 取消异步工作。 |
| `open` | `boolean` | `-` | 受控菜单或编辑弹层展开状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始展开状态。 |
| `popupContainer` | `PopupContainer` | `-` | 下拉菜单或编辑弹层的挂载容器。 |
| `disabled` | `boolean` | `-` | 禁用状态；原生 `fieldset` 禁用时会取消交互触发的人员搜索，禁用期间仍可调用实例 `refresh()` 更新已选人员标签。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 字段尺寸；省略时继承 `InputGroup` 或表单尺寸。 |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | 字段表面变体；省略时继承 `InputGroup`，默认回退到 `'outline'`。 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| `error` | `boolean` | `-` | 是否显式呈现错误状态；省略时继承表单校验状态。 |
| `readOnly` | `boolean` | `-` | 只读状态。 |
| `readPretty` | `boolean` | `-` | 是否以纯阅读态渲染，未指定时继承表单上下文。 |
| `emptyText` | `string` | `-` | 阅读态或标签态下无已选人员时的占位文案（最终回退为 `'-'`）。 |
| `isLabel` | `boolean` | `false` | 启用纯人员标签展示模式，不渲染选择输入框外壳。 |
| `showAvatar` | `boolean` | `true` | 是否在人员项与标签中显示头像。 |
| `showPhone` | `boolean` | `false` | 是否展示拨号联系按钮。 |
| `showChat` | `boolean` | `false` | 是否展示发起聊天按钮。 |
| `call` | `(person: PeopleSelectOption) => void \| Promise<unknown>` | `-` | 应用注入的拨打电话服务回调。 |
| `chat` | `(person: PeopleSelectOption) => void \| Promise<unknown>` | `-` | 应用注入的发起聊天服务回调。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderOption` | `(person: PeopleSelectOption) => ReactNode` | 自定义下拉列表中的人员候选行内容。 |
| `renderLabel` | `(person: PeopleSelectOption) => ReactNode` | 自定义字段中单个已选人员的标签内容。 |
| `renderRead` | `(scope: PeopleSelectReadScope) => ReactNode` | 自定义阅读态与 `isLabel` 模式下的展示内容，参数包含 `{ value, person, people, text }`。 |
| `renderActions` | `(scope: PeopleSelectActionScope) => ReactNode` | 自定义人员卡片/标签的联系操作区，参数包含 `{ person, disabled }`。 |
| `children` | `ReactNode` | 可选的声明式 `Select.Option` 子项，用于补充静态人员目录。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: PeopleSelectValue) => void` | 已提交人员值变化时调用，接收最新选值。 |
| `onChange` | `(value: PeopleSelectValue) => void` | 已提交人员值变化时调用，接收最新选值。 |
| `onOpenChange` | `(open: boolean) => void` | 下拉列表或编辑弹层展开状态变化时调用。 |
| `onSearch` | `(query: string) => void` | 搜索查询触发时调用。 |
| `onLoadError` | `(error: unknown, source: 'options') => void` | 远程人员加载失败时调用，第二个参数固定为 `'options'`。 |
| `onActionError` | `(error: unknown, action: 'call' \| 'chat') => void` | `call` 或 `chat` 联系动作抛出异常或返回被拒绝的 Promise 时调用，携带错误与操作类型。 |

### 实例方法

通过 `ref` 获取 `PeopleSelectInstance` 实例调用以下方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦人员选择字段。 |
| `blur` | `() => void` | 移出人员选择字段焦点。 |
| `refresh` | `() => Promise<void>` | 取消等待执行的搜索，并使用空查询重新加载人员目录。原生 `fieldset` 禁用期间仍可调用 `refresh()` 更新已选人员标签。 |
