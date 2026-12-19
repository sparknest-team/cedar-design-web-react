## Form API

从 `@cedar-design/ui-react/form` 导入 `Form`、`FormItem`、相关 Hooks 和表单类型，从 `@cedar-design/ui-react/form/style` 导入样式。

### Form 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `model` | `Record<string, unknown>` | `{}` | 当前表单各字段值的模型对象，用于与内部受控输入控件绑定。 |
| `rules` | `FormRules` | - | 按字段路径配置校验规则映射；`FormItem` 自身的 `rules` 对该表单项优先。 |
| `layout` | `'horizontal' \| 'vertical' \| 'inline'` | `'horizontal'` | 表单整体排列布局模式。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | 后代控件继承的默认尺寸。 |
| `itemDivider` | `boolean` | `false` | 是否在表单项之间显示分隔线。 |
| `labelAlign` | `'start' \| 'end'` | `'end'` | 标签水平对齐方式。 |
| `contentAlign` | `'start' \| 'center' \| 'end'` | `'start'` | 控件内容区水平对齐方式。 |
| `autoLabelWidth` | `boolean` | `false` | 横向布局中是否自动测量并跟随最宽可见标签的宽度。 |
| `labelColProps` | `FormColProps` | `{ span: 5, offset: 0 }` | 标签列栅格响应式属性，`FormItem` 可单独覆盖。 |
| `wrapperColProps` | `FormColProps` | `{ span: 19, offset: 0 }` | 内容包装列栅格响应式属性，`FormItem` 可单独覆盖。 |
| `labelColStyle` | `CSSProperties` | - | 标签列行内样式，`FormItem` 可单独覆盖。 |
| `wrapperColStyle` | `CSSProperties` | - | 内容包装列行内样式，`FormItem` 可单独覆盖。 |
| `labelColFlex` | `string \| number` | - | 标签列固定或弹性宽度，`FormItem` 可单独覆盖。 |
| `disabled` | `boolean` | - | 后代字段继承的禁用状态（与只读、阅读态相互独立，子项可单独覆盖）。 |
| `readOnly` | `boolean` | - | 后代字段继承的只读状态（子项可单独覆盖）。 |
| `readPretty` | `boolean` | - | 后代字段继承的纯阅读态呈现（子项可单独覆盖）。 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | - | 为后代字段统一设置编辑模式。 |
| `emptyValues` | `readonly unknown[]` | - | 用于展示回退和内置必填校验判空的空值列表。 |
| `emptyText` | `string` | - | 空值在阅读态（`readPretty`）下的默认回退文本。 |
| `scrollToError` | `'start' \| 'end'` | - | 提交失败时自动滚动定位到 DOM 顺序中的第一个（`'start'`）或最后一个（`'end'`）错误字段。 |
| `scrollToErrorOffsetY` | `number \| string` | `0` | 滚动定位错误字段时预留的顶部偏移距离（像素数值或 CSS 长度）。 |

### Form 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 表单内的 `Form.Item`（`FormItem`）及其他布局内容。 |

### Form 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onModelChange` | `(model: Record<string, unknown>) => void` | 程序化重置（`resetFields`）、更新字段（`setFields`）或内部写回模型时触发，请将提供的模型对象同步回填至受控状态。 |
| `onSubmit` | `(result: { values: Record<string, unknown>; errors: FormValidateErrors }, event: FormEvent<HTMLFormElement>) => void` | 接收校验完成后的提交汇总结果。仅当前最新提交会触发回调，并采用最新一次已提交渲染上的处理器；若存在未提交的打开草稿会返回 `editing` 错误。若在 `onSubmitSuccess` 或 `onSubmitFailed` 中再次触发提交，`onSubmit` 会在新提交完成后通知；回调内的异步保存由业务代码自行管理。 |
| `onSubmitSuccess` | `(values: Record<string, unknown>, event: FormEvent<HTMLFormElement>) => void` | 提交校验全部通过且无未处理草稿时触发。 |
| `onSubmitFailed` | `(result: { values: Record<string, unknown>; errors: Record<string, FormSubmitError> }, event: FormEvent<HTMLFormElement>) => void` | 提交校验未通过或存在未保存编辑器草稿时触发。 |
| `onReset` | `(event: FormEvent<HTMLFormElement>) => void` | 原生 `reset` 按钮触发重置时，会先恢复已挂载字段的初始基线值，再调用此回调。 |

### Form 实例方法

通过 `ref`（类型 `FormInstance`，继承原生 `HTMLFormElement`）既可访问原生 `<form>` 元素，也可调用以下命令式方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `validate` | `(callback?: (errors: FormValidateErrors) => void) => Promise<FormValidateErrors>` | 校验全部注册字段；全部通过时解析为 `undefined`，失败时解析为按字段路径索引的错误字典。 |
| `validateField` | `(fields: string \| string[], callback?: (errors: FormValidateErrors) => void) => Promise<FormValidateErrors>` | 校验指定的单个或多个字段路径；通过时解析为 `undefined`，失败时返回对应错误字典。 |
| `clearValidate` | `(fields?: string \| string[]) => void` | 清理指定字段（省略时为全部字段）的校验反馈，并使这些字段正在进行中的旧校验结果失效。 |
| `resetFields` | `(fields?: string \| string[]) => void` | 恢复指定字段记录的初始基线值并取消打开中的编辑草稿；复用的表单项会按各个字段路径分别独立记录初值。 |
| `setFields` | `(patches: Record<string, FormFieldData>) => void` | 使用 `FormFieldData`（`{ value?, status?, message? }`）批量写入字段模型值、校验状态或服务端错误提示。 |
| `scrollToField` | `(field: string, options?: FormScrollOptions) => void` | 在表单内滚动定位指定字段，可选传入 `FormScrollOptions` 定制对齐与滚动行为。 |

### FormItem 属性

可通过 `Form.Item` 或 `FormItem` 使用。除下表自有属性外，表单项还可单独设置 `layout`、`size`、`disabled`、`readOnly`、`readPretty`、`editMode`、`emptyValues`、`emptyText`、`labelAlign`、`contentAlign`、`labelColProps`、`wrapperColProps`、`labelColStyle`、`wrapperColStyle`、`labelColFlex` 以覆盖 `Form` 级设置。

原生 `<label>` 标签点击后可自动聚焦通过 `htmlFor` 显式关联的 `Slider` 滑块；通过 React Portal 渲染到标签外部的内容被点击时不会触发此聚焦。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `field` | `string` | `""` | 绑定的模型路径，支持字段名、点号路径或数组路径（例如 `'rows[0].name'`）。动态改绑 `field` 时会切换字段注册并取消当前已打开的编辑器。 |
| `htmlFor` | `string` | - | 与目标控件原生 `id` 配对以显式指定标签关联对象；未指定时自动扫描单项可编辑控件或为多控件组合建立分组命名。 |
| `labelComponent` | `string` | `'label'` | 渲染标签使用的 HTML 标签名称。 |
| `hideLabel` | `boolean` | `false` | 是否隐藏标签列区域。 |
| `tooltip` | `string` | - | 标签旁展示的可聚焦问号提示气泡文本。 |
| `showColon` | `boolean` | `false` | 标签文本后是否显示冒号。 |
| `noStyle` | `boolean` | `false` | 无布局外壳模式，适合在另一个表单项内部嵌套注册子字段。 |
| `rowProps` | `RowProps` | - | 透传给表单项外层栅格 `Row` 的配置。 |
| `rowClass` | `PopupClassValue` | - | 表单项行容器附加类名。 |
| `contentClass` | `PopupClassValue` | - | 控件内容区容器附加类名。 |
| `contentFlex` | `boolean` | `true` | 内容包装区是否启用弹性布局排布内部控件。 |
| `required` | `boolean` | `false` | 是否启用必填校验并展示必填星号。 |
| `hideAsterisk` | `boolean` | `false` | 必填时是否隐藏视觉星号标记。 |
| `asteriskPosition` | `'start' \| 'end'` | `'start'` | 必填星号位于标签起始侧或末尾侧。 |
| `rules` | `FormRule \| FormRule[]` | - | 当前表单项专属校验规则，优先级高于 `Form` 的 `rules`。 |
| `validateTrigger` | `FormValidateTrigger \| readonly FormValidateTrigger[]` | `'change'` | 触发自动校验的事件时机，支持 `'change'`、`'input'`、`'focus'`、`'blur'`、`'clear'` 或数组组合；传空数组 `[]` 仅在手动校验与表单提交时校验。 |
| `validateStatus` | `'success' \| 'warning' \| 'danger' \| 'validating'` | - | 显式覆盖当前表单项展示的校验状态。 |
| `feedback` | `boolean` | `false` | 是否在支持反馈的字段上开启校验状态反馈标识。 |

### FormItem 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 表单项包裹的字段控件或子内容。 |
| `label` | `ReactNode` | 表单项可见标签文案或节点，也可为多控件组合提供可访问组名称。 |
| `help` | `ReactNode` | 自定义帮助说明文本或节点；出现可见校验错误提示时，错误提示优先于 `help` 展示。 |
| `extra` | `ReactNode` | 始终展示在控件下方的辅助附加说明内容。 |

### FormItem 实例引用

`ref`（类型 `FormItemInstance`，即 `HTMLDivElement | null`）指向表单项外层根 `div` 元素（开启 `noStyle` 时为 `null`）。

### 自定义字段接入与默认配置

运行时属性定义对象可通过导出的 `formProps` 和 `formItemProps` 读取。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `useFormItem` | `(options?: FormItemControlOptions) => ReturnType<typeof useFormItem>` | 在自定义表单控件内读取继承的尺寸、禁用、只读与语义状态（`mergedStatus`、`feedback`），并获取转发 `'change'`、`'input'`、`'focus'`、`'blur'`、`'clear'` 校验事件的 `eventHandlers`。 |
| `useFormErrorDescription` | `() => { id?: string; text?: string; describe: (ariaDescribedBy?: unknown) => string \| undefined }` | 将可见的表单错误或显式 `help` 文案关联合并到自定义控件的 `aria-describedby` 可访问描述上。 |
| `Form.setPropsDefaults` | `(defaults: Partial<FormProps>) => void` | 设置 `Form` 组件的全局默认属性。 |
| `FormItem.setPropsDefaults` | `(defaults: Partial<FormItemProps>) => void` | 设置 `FormItem`（同 `Form.Item.setPropsDefaults`）的全局默认属性。 |

### 使用说明与边界行为

- 校验器抛错或返回的 `Promise` 被拒绝时，失焦等事件触发的自动校验以及表单提交会通过所属窗口的 `reportError` 报告异常（环境不支持该方法时回退到控制台），加载反馈清理后仍可再次校验或提交；主动调用 `validate()`、`validateField()` 时，由调用者自行处理返回 `Promise` 的拒绝。
- 校验执行期间，若模型中的嵌套值或字段校验规则发生变化（包括原地修改规则对象并触发重新渲染），旧的校验结果不会更新字段反馈，也不会发布提交结果。提交校验期间打开字段延迟编辑器同样会使该次提交失效，即使编辑器在校验完成前已经关闭。
- 提交与重置由收到事件的原生 `form` 处理；对话框等弹层中通过 React Portal 渲染的独立表单各自处理自己的提交与重置，表单外的按钮可通过原生 `form` 属性关联到目标表单。
