## Search API

从 `@cedar-design/ui-react/search` 导入 `Search`、`SearchProps`、`SearchField`、`SearchResult` 和 `SearchInstance`。样式入口为 `@cedar-design/ui-react/search/style`。

### 属性

`Search` 继承 `Input` 的其余输入与延迟编辑属性（如 `maxLength`、`modelModifiers`、`open`、`defaultOpen`、`popupContainer`、`beforeCommit`、`emptyText`、`emptyValue`、`emptyValues`、`type`、`autoFocus`、`enterKeyHint` 等）。`SearchResult` 包含 `modelField`、`modelValue`、`model` 和 `recentSearches`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string \| null` | `-` | 受控查询文本 |
| `defaultValue` | `string` | `''` | 非受控初始查询文本 |
| `fields` | `readonly SearchField[]` | `[]` | 可搜索字段列表（每项含 `value`、`label` 及可选 `placeholder`）；非空时渲染前置字段选择器 |
| `modelField` | `string` | `-` | 受控当前搜索字段键值 |
| `defaultField` | `string` | `-` | 非受控初始搜索字段键值（省略时默认取 `fields[0]?.value`） |
| `model` | `Record<string, unknown>` | `-` | 业务查询模型对象；切换字段后，新查询写入所选字段 |
| `recentSearches` | `readonly string[]` | `[]` | 搜索历史列表；搜索结果中的 `recentSearches` 会自动整理首尾空白、过滤空字符串并去重 |
| `maxSearchHistoryCount` | `number` | `5` | `SearchResult.recentSearches` 保留的历史条数上限 |
| `label` | `string` | `-` | 搜索框标签文本（`fields` 为空时显示前置标签，否则作为字段选择器的无障碍名称） |
| `placeholder` | `string` | `-` | 输入框占位文本（当前字段未单独定义 `placeholder` 时生效） |
| `searchButton` | `boolean` | `false` | 是否启用尾部主搜索按钮 |
| `searchIcon` | `string` | `'search'` | 搜索图标名称 |
| `buttonText` | `string` | `-` | 主搜索按钮文本及内部搜索图标按钮的无障碍标签 |
| `buttonProps` | `ButtonProps` | `-` | 透传给搜索按钮或动作按钮的 `Button` 属性 |
| `showAction` | `boolean` | `false` | 未开启 `searchButton` 时是否显示尾部文本动作按钮 |
| `actionType` | `'search' \| 'cancel'` | `'cancel'` | 尾部动作按钮行为类型：触发搜索或取消搜索 |
| `actionText` | `string` | `-` | 尾部动作按钮文案 |
| `selectStyle` | `CSSProperties` | `-` | 前置字段选择器的内联样式 |
| `shape` | `'default' \| 'rounded' \| 'pill'` | `'default'` | 搜索框外框圆角形态 |
| `background` | `string` | `-` | 外层容器背景色 |
| `inputBackground` | `string` | `-` | 输入区域背景色 |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | 内部输入框外观变体 |
| `size` | `ComponentSize` | `'md'` | 搜索框尺寸 |
| `clearable` | `boolean` | `false` | 是否显示清空按钮 |
| `loading` | `boolean` | `false` | 是否处于加载中；加载状态下阻止提交搜索 |
| `loadingMode` | `'default' \| 'line'` | `'default'` | 加载指示器呈现方式 |
| `disabled` | `boolean` | `undefined` | 是否禁用组件 |
| `readOnly` | `boolean` | `undefined` | 是否只读 |
| `error` | `boolean` | `undefined` | 是否呈现错误状态 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 编辑方式 |
| `readPretty` | `boolean` | `undefined` | 是否以阅读态渲染 |
| `ariaLabel` | `string` | `-` | 搜索输入框的可访问名称（省略时依次回退 `aria-label` 与 `label`） |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `prefix` | `ReactNode` | 内部输入框前缀节点 |
| `suffix` | `ReactNode` | 内部输入框后缀附加节点 |
| `renderLabel` | `() => ReactNode` | `fields` 为空时自定义前置标签内容 |
| `renderAction` | `() => ReactNode` | 自定义尾部动作按钮（`showAction`）内容 |
| `renderButtonContent` | `() => ReactNode` | 自定义主搜索按钮（`searchButton`）内容 |
| `renderButtonIcon` | `() => ReactNode` | 自定义主搜索按钮（`searchButton`）图标 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义输入框清空图标渲染 |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | 自定义阅读态（`readPretty`）展示内容 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | 查询文本变化时触发，接收建议的新值 |
| `onModelFieldChange` | `(field: string) => void` | 切换搜索字段时触发；切换字段后当前查询清空且后续查询写入所选字段 |
| `onModelChange` | `(model: Record<string, unknown>) => void` | 配置 `model` 与 `fields` 时，随查询或字段切换输出更新后的业务模型副本 |
| `onInput` | `(value: string, event: Event) => void` | 监听输入框即时输入事件 |
| `onChange` | `(value: string \| null, event: Event) => void` | 监听提交变化（输入提交、切换字段、点选历史或取消搜索） |
| `onSearch` | `(result: SearchResult, event: Event) => void` | 在本次更新提交后调用，接收基于当前已接受值生成的 `SearchResult` 和原始事件。取消搜索、禁用、加载或卸载组件会丢弃尚未交付的搜索请求；关闭历史或切换搜索字段后，旧历史列表上的操作也会被丢弃 |
| `onCancel` | `(event: Event) => void` | 点击取消动作按钮时触发，同时清空输入并丢弃待交付的搜索请求 |
| `onClear` | `(event: Event) => void` | 点击输入框清空按钮时触发 |
| `onPressEnter` | `(event: React.KeyboardEvent<HTMLInputElement>) => void` | 按下回车键时触发；直排模式下未阻止默认行为时随即触发搜索 |
| `onFocus` | `(event: React.FocusEvent<HTMLInputElement>) => void` | 输入框聚焦时触发 |
| `onBlur` | `(event: React.FocusEvent<HTMLInputElement>) => void` | 输入框失焦时触发 |

### 实例方法

通过 `ref`（类型 `SearchInstance`）可调用以下方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦内部搜索输入框 |
| `blur` | `() => void` | 使内部搜索输入框失焦 |
