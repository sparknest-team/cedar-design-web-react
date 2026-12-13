## Checkbox API

从 `@cedar-design/ui-react/checkbox` 导入 `Checkbox`、`CheckboxGroup`、`CheckboxValue`、`CheckboxInstance` 和 `CheckboxGroupInstance`。按需样式入口为 `@cedar-design/ui-react/checkbox/style`。

原生表单重置时，非受控项静默恢复默认值且不触发选择回调，受控项保留当前已接受的值；若分组内的选项分属不同原生表单，重置某个表单仅恢复该表单所属的选项。

### Checkbox 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `checked` | `boolean \| CheckboxValue[] \| null` | - | 独立复选框的受控模型，支持布尔值（记录勾选状态）或数组集合（勾选时增删当前项的 `value`）；位于分组内时由 `CheckboxGroup` 接管模型。 |
| `defaultChecked` | `boolean \| CheckboxValue[] \| null` | `false` | 独立复选框的非受控初始选中模型。 |
| `value` | `CheckboxValue`（`string \| number \| boolean`） | `true` | 当前复选框代表的值，用于数组模型或 `CheckboxGroup` 识别该选项。 |
| `variant` | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` | 复选框外观变体；分组设置优先 |
| `size` | `ComponentSize` | `undefined` | 分段控件尺寸（`xs`–`xl`）；未设置时继承分组或表单 |
| `status` | `SemanticStatus` | `undefined` | 选中态语义色彩状态；未设置时继承分组 |
| `indeterminate` | `boolean` | `false` | 半选（混合）状态；原生输入元素负责已选和半选状态同步，取消原生点击事件后，控件会在事件结束后恢复为已提交的受控勾选与半选状态。 |
| `disabled` | `boolean` | - | 是否禁用；未设置时继承分组或表单状态。 |
| `readOnly` | `boolean` | - | 是否只读；只读输入框仍可获得键盘焦点。 |
| `error` | `boolean` | - | 是否展示错误状态外观。 |
| `uninjectGroupContext` | `boolean` | `false` | 挂载时设为 `true` 可使该子复选框脱离外层 `CheckboxGroup` 上下文独立管理。 |
| `iconSize` | `number \| string` | - | 复选图标尺寸。 |
| `checkedColor` | `string` | - | 选中或半选状态下的自定义图标颜色。 |
| `uncheckedColor` | `string` | - | 未选中状态下的自定义图标颜色。 |
| `ripple` | `boolean` | `true` | 是否开启操作水波纹反馈。 |
| `name` | `string` | - | 原生 `input` 名称；子项未提供 `name` 时继承外层 `CheckboxGroup` 的 `name`。 |
| `form` | `string` | - | 关联外部原生表单元素的 `id`。 |
| `required` | `boolean` | - | 原生必填标记。 |
| `aria-label` | `string` | - | 原生可访问名称；当可见文本或自定义图标无法命名输入时请提供此属性。 |
| `ariaLabel` | `string` | - | 可访问名称的驼峰属性别名。 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 字段编辑模式；使用 `'click'` 或 `'dblclick'` 启用延迟弹层编辑。弹层打开后连续操作会逐次更新最新草稿，取消弹层后已排队的点击和按键事件会被丢弃。 |
| `open` | `boolean` | - | 延迟编辑器的受控展开状态。 |
| `defaultOpen` | `boolean` | `false` | 延迟编辑器的非受控初始展开状态。 |
| `popupContainer` | `PopupContainer` | - | 延迟编辑器的挂载容器，传 `false` 原地渲染。 |
| `beforeCommit` | `BeforeFieldCommit<boolean \| CheckboxValue[] \| null>` | - | 延迟编辑提交前的异步或同步守卫。 |
| `clearable` | `boolean` | `false` | 延迟编辑或字段呈现中是否允许清空。 |
| `emptyValues` | `readonly unknown[]` | - | 判定为空值的列表。 |
| `emptyValue` | `boolean \| CheckboxValue[] \| null \| (() => boolean \| CheckboxValue[] \| null)` | - | 清空操作产出的目标模型值。 |
| `readPretty` | `boolean` | - | 是否启用阅读态展示。 |
| `emptyText` | `string` | - | 阅读态下空值的回退展示文案。 |

### Checkbox 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { checked: boolean }) => ReactNode)` | 复选框标签内容，支持传入渲染函数动态读取当前 `checked` 状态。 |
| `renderCheckbox` | `(state: { checked: boolean; disabled: boolean; indeterminate: boolean }) => ReactNode` | 替换整个可见复选控件外观；替换掉可见标签时请同时提供可访问名称。 |
| `checkedIcon` | `ReactNode` | 自定义选中状态的图标节点。 |
| `uncheckedIcon` | `ReactNode` | 自定义未选中状态的图标节点。 |
| `indeterminateIcon` | `ReactNode` | 自定义半选状态的图标节点。 |
| `renderRead` | `(value: boolean \| CheckboxValue[] \| null, text: string) => ReactNode` | 自定义阅读态（`readPretty`）展示内容。 |

### Checkbox 事件回调

输入法组字期间，`Enter` 和空格键交由输入法处理，不会误触发复选切换。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(checked: boolean \| CheckboxValue[] \| null) => void` | 模型更新通知，调用时机先于 `onChange`。 |
| `onChange` | `(checked: boolean \| CheckboxValue[] \| null, event?: Event) => void` | 勾选变更通知，存在触发源原生事件时作为第二参数传入。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑器展开状态变化时触发。 |

### Checkbox 实例方法

通过 `ref`（类型 `CheckboxInstance`）调用以下实例方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `toggle` | `(checked?: boolean) => void` | 切换复选框状态，或显式切换到指定的布尔勾选状态。 |
| `focus` | `(options?: FocusOptions) => void` | 使底层复选输入获得焦点。 |
| `blur` | `() => void` | 使底层复选输入失去焦点。 |

### CheckboxGroup 属性

`Checkbox.Group` 与 `CheckboxGroup` 指向同一复选框组组件，可通过 `options` 生成选项或直接包裹子 `Checkbox`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `CheckboxValue[] \| null` | - | 受控已选值数组。 |
| `defaultValue` | `CheckboxValue[]` | `[]` | 非受控初始已选值数组。 |
| `max` | `number` | - | 最多可勾选的项数上限（非负整数）。 |
| `variant` | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` | 复选框组外观变体 |
| `size` | `ComponentSize` | `undefined` | 复选框组尺寸（`xs`–`xl`）；未设置时继承表单 |
| `status` | `SemanticStatus` | `undefined` | 组内选中项继承的语义色彩状态 |
| `orientation` | `'horizontal' \| 'vertical'` | - | 分组选项的横向或纵向排列方向。 |
| `block` | `boolean` | `false` | 是否撑满父容器宽度；分段外观水平排列时各选项等宽分布。 |
| `options` | `ChoiceOptions` | - | 支持原始值数组、选项对象数组，或接收空查询与 `{ signal }` 的异步加载函数。 |
| `fieldNames` | `ChoiceFieldNames` | - | 映射选项对象中的 `value`、`label`、`disabled`、`readonly` 和 `indeterminate` 字段名。 |
| `disabled` | `boolean` | - | 整组禁用状态；未设置时继承表单状态。 |
| `readOnly` | `boolean` | - | 整组只读状态；未设置时继承表单状态。 |
| `error` | `boolean` | - | 整组错误外观状态。 |
| `name` | `string` | - | 为未单独指定 `name` 的组内子复选框提供共享的原生 `name`。 |
| `aria-label` | `string` | - | 复选框组根容器的可访问名称。 |
| `ariaLabel` | `string` | - | 可访问名称的驼峰属性别名。 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 分组字段编辑模式。 |
| `open` | `boolean` | - | 延迟编辑器的受控展开状态。 |
| `defaultOpen` | `boolean` | `false` | 延迟编辑器的非受控初始展开状态。 |
| `popupContainer` | `PopupContainer` | - | 延迟编辑器的挂载容器。 |
| `beforeCommit` | `BeforeFieldCommit<CheckboxValue[] \| null>` | - | 延迟编辑提交前的守卫函数。 |
| `clearable` | `boolean` | `false` | 是否支持清空组选择。 |
| `emptyValues` | `readonly unknown[]` | - | 判定为空值的列表。 |
| `emptyValue` | `CheckboxValue[] \| null \| (() => CheckboxValue[] \| null)` | - | 清空操作产出的模型值。 |
| `readPretty` | `boolean` | - | 是否启用阅读态展示。 |
| `emptyText` | `string` | - | 阅读态下空值的回退展示文案。 |

### CheckboxGroup 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 手动声明的子级 `Checkbox` 节点。 |
| `renderLabel` | `(state: { data: CheckboxOption; checked: boolean }) => ReactNode` | 根据选项数据与当前勾选状态自定义渲染每个选项的标签。 |
| `renderCheckbox` | `(state: { checked: boolean; disabled: boolean; indeterminate: boolean }) => ReactNode` | 统一替换组内各个复选框的可见控件外观。 |
| `renderRead` | `(value: CheckboxValue[] \| null, text: string) => ReactNode` | 自定义分组在阅读态（`readPretty`）下的展示内容。 |

### CheckboxGroup 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: CheckboxValue[] \| null) => void` | 分组已选数组更新时触发，先于 `onChange` 调用。 |
| `onChange` | `(value: CheckboxValue[] \| null, event?: Event) => void` | 分组已选数组变化时触发，携带可选的底层原生事件。 |
| `onLoadError` | `(error: unknown) => void` | 异步 `options` 加载函数失败时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 分组延迟编辑器展开状态变化时触发。 |

### CheckboxGroup 实例方法

通过 `ref`（类型 `CheckboxGroupInstance`）调用以下批量选择方法。受控模式下由父组件决定是否采纳返回的建议数组。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `checkAll` | `() => CheckboxValue[]` | 全选所有可编辑候选项并返回本次建议的数组，自动遵守 `max` 上限并保留处于禁用或只读状态的已有勾选项。 |
| `inverseAll` | `() => CheckboxValue[]` | 反选所有可编辑候选项并返回本次建议的数组，自动遵守 `max` 上限并保留处于禁用或只读状态的已有勾选项。 |
