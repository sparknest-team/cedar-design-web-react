## Radio API

从 `@cedar-design/ui-react/radio` 导入 `Radio`、`RadioGroup`、`RadioProps`、`RadioGroupProps`、`RadioOption`、`RadioValue`、`RadioInstance` 和 `RadioGroupInstance`。按需样式入口为 `@cedar-design/ui-react/radio/style`。

### Radio 属性

原生表单重置时，非受控项恢复初始值，受控项保留已接受的值，且重置不触发选择回调。输入法组字期间，单选框跳过键盘激活。启用延迟编辑弹层后，连续操作会逐次更新草稿；取消弹层后，已排队的点击和按键会被丢弃。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `RadioValue \| null` | `undefined` | 独立单选的受控模型值；当模型等于选项自身的 `value` 时显示为选中 |
| `defaultValue` | `RadioValue \| null` | `null` | 独立单选的非受控初始模型值 |
| `value` | `RadioValue` | `true` | 当前选项对应的值（`string \| number \| boolean`） |
| `variant` | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` | 选择普通单选、胶囊分段（capsule）、围合分段（enclosed）或紧贴线框按钮（outline）外观 |
| `size` | `ComponentSize` | `undefined` | 分段控件尺寸（`xs`–`xl`）；未设置时继承分组或表单 |
| `status` | `SemanticStatus` | `undefined` | 选中态语义色彩状态；未设置时继承分组 |
| `disabled` | `boolean` | `undefined` | 是否禁用；禁用控件不可操作 |
| `readOnly` | `boolean` | `undefined` | 是否只读；只读控件仍可聚焦并保持原选择 |
| `error` | `boolean` | `undefined` | 是否呈现错误状态 |
| `name` | `string` | `-` | 原生单选输入的 `name`；子项未指定时继承分组名称 |
| `form` | `string` | `-` | 原生 `form` 属性，作用于内部单选输入 |
| `required` | `boolean` | `-` | 原生 `required` 属性，作用于内部单选输入 |
| `ariaLabel` | `string` | `-` | 单选输入的可访问名称（也可使用原生 `aria-label`）；没有可见标签时请提供可访问名称 |
| `iconSize` | `number \| string` | `-` | 普通单选外观下的图标尺寸 |
| `checkedColor` | `string` | `-` | 普通单选外观下的选中态颜色 |
| `uncheckedColor` | `string` | `-` | 普通单选外观下的未选中态颜色 |
| `ripple` | `boolean` | `true` | 普通单选外观下是否开启水波效果 |
| `uninjectGroupContext` | `boolean` | `false` | 挂载时脱离外层 `Radio.Group` 上下文以独立管理状态 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 独立单选的编辑模式；使用 `'click'` 或 `'dblclick'` 启用延迟编辑弹层 |
| `open` | `boolean` | `undefined` | 延迟编辑弹层的受控打开状态 |
| `defaultOpen` | `boolean` | `false` | 延迟编辑弹层的非受控默认打开状态 |
| `popupContainer` | `string \| HTMLElement \| false` | `undefined` | 延迟编辑弹层的挂载容器，`false` 表示原地挂载 |
| `beforeCommit` | `CommitGuard<RadioValue \| null>` | `-` | 检查延迟编辑提交的守卫函数，支持返回布尔值、Promise 或调用 `done`，并可通过 `context.signal` 感知取消 |
| `clearable` | `boolean` | `false` | 延迟编辑弹层是否提供清除动作 |
| `emptyValue` | `(RadioValue \| null) \| (() => RadioValue \| null)` | `undefined` | 字段清除时写入的值，省略时回退为 `defaultValue` |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | 字段判空值列表 |
| `readPretty` | `boolean` | `undefined` | 是否以阅读态展示 |
| `emptyText` | `string` | `'-'` | 阅读态下值为空时的展示文案 |

### Radio 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { checked: boolean; disabled: boolean }) => ReactNode)` | 选项标签内容，支持根据已选与禁用状态渲染；没有可见标签时请提供可访问名称 |
| `renderRadio` | `(state: { checked: boolean; disabled: boolean }) => ReactNode` | 普通单选外观下根据已选与禁用状态自定义控件内容 |
| `checkedIcon` | `ReactNode` | 普通单选外观下替换选中态图标 |
| `uncheckedIcon` | `ReactNode` | 普通单选外观下替换未选中态图标 |
| `renderRead` | `(value: RadioValue \| null, text: string) => ReactNode` | 自定义阅读态展示内容 |

### Radio 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: RadioValue \| null) => void` | 模型值更新通知，触发顺序先于 `onChange` |
| `onChange` | `(value: RadioValue \| null, event?: Event) => void` | 选择变更回调；存在原生事件时同时提供该事件 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层打开状态变更回调 |

### Radio 实例方法

通过 `ref`（类型 `RadioInstance`）可调用以下方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `select` | `() => void` | 选中当前单选框（禁用、只读或已选中时不生效） |
| `focus` | `(options?: FocusOptions) => void` | 聚焦单选输入（延迟编辑模式下聚焦或展开编辑器） |
| `blur` | `() => void` | 使单选输入或延迟编辑器失焦 |

### Radio.Group 属性

`Radio.Group` 与 `RadioGroup` 两个入口指向同一分组组件，可提供 `options` 或子单选框（子项可在挂载时通过 `uninjectGroupContext` 独立管理）。原生表单重置时，非受控组恢复初始值，受控组保留已接受的值；组内选项分属不同表单时，保留另一个表单已选中的选项，且重置不触发选择回调。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `RadioValue \| null` | `undefined` | 分组受控选中值 |
| `defaultValue` | `RadioValue \| null` | `null` | 分组非受控初始选中值 |
| `options` | `readonly ChoiceOptionInput[] \| ((query: string, context: { signal: AbortSignal }) => readonly ChoiceOptionInput[] \| Promise<readonly ChoiceOptionInput[]>)` | `-` | 选项列表，支持基础值、选项对象，或接收空查询 `""` 和 `{ signal }` 的同步/异步加载函数 |
| `fieldNames` | `ChoiceFieldNames` | `-` | 映射选项对象中的 `value`、`label`、`disabled` 和 `readonly` 字段名 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 组内单选项排列方向 |
| `block` | `boolean` | `false` | 是否撑满父容器宽度；分段外观水平排列时各选项等宽分布 |
| `size` | `ComponentSize` | `'md'` | 分组尺寸（未指定时依次继承表单尺寸、全局配置尺寸或 `'md'`） |
| `status` | `SemanticStatus` | `undefined` | 组内选中项继承的语义色彩状态 |
| `variant` | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` | 组内单选项外观（普通单选、胶囊分段、围合分段或紧贴线框按钮） |
| `name` | `string` | `-` | 分组名称；提供时组内未单独覆盖 `name` 的原生输入共用该名称 |
| `disabled` | `boolean` | `undefined` | 是否整组禁用 |
| `readOnly` | `boolean` | `undefined` | 是否整组只读 |
| `error` | `boolean` | `undefined` | 是否整组呈现错误状态 |
| `ariaLabel` | `string` | `-` | 单选组（`role="radiogroup"`）的可访问名称（也支持原生 `aria-label`） |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 编辑模式；使用 `'click'` 或 `'dblclick'` 启用延迟编辑。弹层打开后连续操作会逐次更新草稿；取消弹层后已排队的点击和按键会被丢弃 |
| `open` | `boolean` | `undefined` | 延迟编辑弹层的受控打开状态 |
| `defaultOpen` | `boolean` | `false` | 延迟编辑弹层的非受控默认打开状态 |
| `popupContainer` | `string \| HTMLElement \| false` | `undefined` | 延迟编辑弹层的挂载容器 |
| `beforeCommit` | `CommitGuard<RadioValue \| null>` | `-` | 检查延迟编辑提交的守卫函数 |
| `clearable` | `boolean` | `false` | 延迟编辑弹层是否提供清除动作 |
| `emptyValue` | `(RadioValue \| null) \| (() => RadioValue \| null)` | `undefined` | 清除时写入的值，省略时回退为 `defaultValue` |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | 字段判空值列表 |
| `readPretty` | `boolean` | `undefined` | 是否以阅读态展示 |
| `emptyText` | `string` | `'-'` | 阅读态下值为空时的展示文案 |

### Radio.Group 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 未传入 `options` 时渲染的子单选框内容 |
| `renderLabel` | `(state: { data: RadioOption; checked: boolean }) => ReactNode` | 使用 `options` 时自定义选项标签渲染 |
| `renderRadio` | `(state: { checked: boolean; disabled: boolean }) => ReactNode` | 普通单选外观下自定义组内选项控件内容 |
| `renderRead` | `(value: RadioValue \| null, text: string) => ReactNode` | 自定义阅读态展示内容 |

### Radio.Group 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: RadioValue \| null) => void` | 选中值更新通知，触发顺序先于 `onChange` |
| `onChange` | `(value: RadioValue \| null, event?: Event) => void` | 选中值变更回调；存在原生事件时同时提供该事件 |
| `onLoadError` | `(reason: unknown) => void` | `options` 加载函数执行失败时的错误回调 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层打开状态变更回调 |
| `onKeyDown` | `(event: React.KeyboardEvent<HTMLDivElement>) => void` | 键盘按下回调。方向键、`Home` 和 `End` 可在组内导航，左右键遵循阅读方向；回调可调用 `preventDefault()` 阻止导航。输入法组字期间跳过激活与组内导航；方向键导航会跳过原生禁用 `fieldset` 中的单选项，首个 `legend` 中可用的控件仍参与导航 |

### Radio.Group 实例引用

直排单选组（非阅读态且 `editMode="direct"`）的 `ref`（类型 `RadioGroupInstance`）指向根 `HTMLDivElement`。
