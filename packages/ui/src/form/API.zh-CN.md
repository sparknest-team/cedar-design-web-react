## API

从 `@cedar-design/ui-react/form` 导入 `Form`、`FormItem`、相关 Hooks 和表单类型，从 `@cedar-design/ui-react/form/style` 导入样式。

### Form Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `model` | 当前表单各字段值的模型对象，用于与内部受控输入控件绑定。 | `Record<string, unknown>` | `{}` |
| `rules` | 按字段路径配置校验规则映射；`FormItem` 自身的 `rules` 对该表单项优先。 | `FormRules` | - |
| `layout` | 表单整体排列布局模式。 | `'horizontal' \| 'vertical' \| 'inline'` | `'horizontal'` |
| `size` | 后代控件继承的默认尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `itemDivider` | 是否在表单项之间显示分隔线。 | `boolean` | `false` |
| `labelAlign` | 标签水平对齐方式。 | `'start' \| 'end'` | `'end'` |
| `contentAlign` | 控件内容区水平对齐方式。 | `'start' \| 'center' \| 'end'` | `'start'` |
| `autoLabelWidth` | 横向布局中是否自动测量并跟随最宽可见标签的宽度。 | `boolean` | `false` |
| `labelColProps` | 标签列栅格响应式属性，`FormItem` 可单独覆盖。 | `FormColProps` | `{ span: 5, offset: 0 }` |
| `wrapperColProps` | 内容包装列栅格响应式属性，`FormItem` 可单独覆盖。 | `FormColProps` | `{ span: 19, offset: 0 }` |
| `labelColStyle` | 标签列行内样式，`FormItem` 可单独覆盖。 | `CSSProperties` | - |
| `wrapperColStyle` | 内容包装列行内样式，`FormItem` 可单独覆盖。 | `CSSProperties` | - |
| `labelColFlex` | 标签列固定或弹性宽度，`FormItem` 可单独覆盖。 | `string \| number` | - |
| `disabled` | 后代字段继承的禁用状态（与只读、阅读态相互独立，子项可单独覆盖）。 | `boolean` | - |
| `readOnly` | 后代字段继承的只读状态（子项可单独覆盖）。 | `boolean` | - |
| `readPretty` | 后代字段继承的纯阅读态呈现（子项可单独覆盖）。 | `boolean` | - |
| `editMode` | 为后代字段统一设置编辑模式。 | `'direct' \| 'click' \| 'dblclick'` | - |
| `emptyValues` | 用于展示回退和内置必填校验判空的空值列表。 | `readonly unknown[]` | - |
| `emptyText` | 空值在阅读态（`readPretty`）下的默认回退文本。 | `string` | - |
| `scrollToError` | 提交失败时自动滚动定位到 DOM 顺序中的第一个（`'start'`）或最后一个（`'end'`）错误字段。 | `'start' \| 'end'` | - |
| `scrollToErrorOffsetY` | 滚动定位错误字段时预留的顶部偏移距离（像素数值或 CSS 长度）。 | `number \| string` | `0` |

### Form Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 表单内的 `Form.Item`（`FormItem`）及其他布局内容。 |

### Form Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onModelChange` | `(model: Record<string, unknown>) => void` | 程序化重置（`resetFields`）、更新字段（`setFields`）或内部写回模型时触发，请将提供的模型对象同步回填至受控状态。 |
| `onSubmit` | `(result: { values: Record<string, unknown>; errors: FormValidateErrors }, event: FormEvent<HTMLFormElement>) => void` | 接收校验完成后的提交汇总结果。仅当前最新提交会触发回调，并采用最新一次已提交渲染上的处理器；若存在未提交的打开草稿会返回 `editing` 错误。若在 `onSubmitSuccess` 或 `onSubmitFailed` 中再次触发提交，`onSubmit` 会在新提交完成后通知；回调内的异步保存由业务代码自行管理。 |
| `onSubmitSuccess` | `(values: Record<string, unknown>, event: FormEvent<HTMLFormElement>) => void` | 提交校验全部通过且无未处理草稿时触发。 |
| `onSubmitFailed` | `(result: { values: Record<string, unknown>; errors: Record<string, FormSubmitError> }, event: FormEvent<HTMLFormElement>) => void` | 提交校验未通过或存在未保存编辑器草稿时触发。 |
| `onReset` | `(event: FormEvent<HTMLFormElement>) => void` | 原生 `reset` 按钮触发重置时，会先恢复已挂载字段的初始基线值，再调用此回调。 |

### Form Methods

通过 `ref`（类型 `FormInstance`，继承原生 `HTMLFormElement`）既可访问原生 `<form>` 元素，也可调用以下命令式方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `validate` | `(callback?: (errors: FormValidateErrors) => void) => Promise<FormValidateErrors>` | 校验全部注册字段；全部通过时解析为 `undefined`，失败时解析为按字段路径索引的错误字典。 |
| `validateField` | `(fields: string \| string[], callback?: (errors: FormValidateErrors) => void) => Promise<FormValidateErrors>` | 校验指定的单个或多个字段路径；通过时解析为 `undefined`，失败时返回对应错误字典。 |
| `clearValidate` | `(fields?: string \| string[]) => void` | 清理指定字段（省略时为全部字段）的校验反馈，并使这些字段正在进行中的旧校验结果失效。 |
| `resetFields` | `(fields?: string \| string[]) => void` | 恢复指定字段记录的初始基线值并取消打开中的编辑草稿；复用的表单项会按各个字段路径分别独立记录初值。 |
| `setFields` | `(patches: Record<string, FormFieldData>) => void` | 使用 `FormFieldData`（`{ value?, status?, message? }`）批量写入字段模型值、校验状态或服务端错误提示。 |
| `scrollToField` | `(field: string, options?: FormScrollOptions) => void` | 在表单内滚动定位指定字段，可选传入 `FormScrollOptions` 定制对齐与滚动行为。 |

### FormItem Props

可通过 `Form.Item` 或 `FormItem` 使用。除下表自有属性外，表单项还可单独设置 `layout`、`size`、`disabled`、`readOnly`、`readPretty`、`editMode`、`emptyValues`、`emptyText`、`labelAlign`、`contentAlign`、`labelColProps`、`wrapperColProps`、`labelColStyle`、`wrapperColStyle`、`labelColFlex` 以覆盖 `Form` 级设置。

原生 `<label>` 标签点击后可自动聚焦通过 `htmlFor` 显式关联的 `Slider` 滑块；通过 React Portal 渲染到标签外部的内容被点击时不会触发此聚焦。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `field` | 绑定的模型路径，支持字段名、点号路径或数组路径（例如 `'rows[0].name'`）。动态改绑 `field` 时会切换字段注册并取消当前已打开的编辑器。 | `string` | `""` |
| `htmlFor` | 与目标控件原生 `id` 配对以显式指定标签关联对象；未指定时自动扫描单项可编辑控件或为多控件组合建立分组命名。 | `string` | - |
| `labelComponent` | 渲染标签使用的 HTML 标签名称。 | `string` | `'label'` |
| `hideLabel` | 是否隐藏标签列区域。 | `boolean` | `false` |
| `tooltip` | 标签旁展示的可聚焦问号提示气泡文本。 | `string` | - |
| `showColon` | 标签文本后是否显示冒号。 | `boolean` | `false` |
| `noStyle` | 无布局外壳模式，适合在另一个表单项内部嵌套注册子字段。 | `boolean` | `false` |
| `rowProps` | 透传给表单项外层栅格 `Row` 的配置。 | `RowProps` | - |
| `rowClass` | 表单项行容器附加类名。 | `PopupClassValue` | - |
| `contentClass` | 控件内容区容器附加类名。 | `PopupClassValue` | - |
| `contentFlex` | 内容包装区是否启用弹性布局排布内部控件。 | `boolean` | `true` |
| `required` | 是否启用必填校验并展示必填星号。 | `boolean` | `false` |
| `hideAsterisk` | 必填时是否隐藏视觉星号标记。 | `boolean` | `false` |
| `asteriskPosition` | 必填星号位于标签起始侧或末尾侧。 | `'start' \| 'end'` | `'start'` |
| `rules` | 当前表单项专属校验规则，优先级高于 `Form` 的 `rules`。 | `FormRule \| FormRule[]` | - |
| `validateTrigger` | 触发自动校验的事件时机，支持 `'change'`、`'input'`、`'focus'`、`'blur'`、`'clear'` 或数组组合；传空数组 `[]` 仅在手动校验与表单提交时校验。 | `FormValidateTrigger \| readonly FormValidateTrigger[]` | `'change'` |
| `validateStatus` | 显式覆盖当前表单项展示的校验状态。 | `'success' \| 'warning' \| 'danger' \| 'validating'` | - |
| `feedback` | 是否在支持反馈的字段上开启校验状态反馈标识。 | `boolean` | `false` |

### FormItem Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 表单项包裹的字段控件或子内容。 |
| `label` | `ReactNode` | 表单项可见标签文案或节点，也可为多控件组合提供可访问组名称。 |
| `help` | `ReactNode` | 自定义帮助说明文本或节点；出现可见校验错误提示时，错误提示优先于 `help` 展示。 |
| `extra` | `ReactNode` | 始终展示在控件下方的辅助附加说明内容。 |

### FormItem Methods

`ref`（类型 `FormItemInstance`，即 `HTMLDivElement | null`）指向表单项外层根 `div` 元素（开启 `noStyle` 时为 `null`）。

### Form Hooks

运行时属性定义对象可通过导出的 `formProps` 和 `formItemProps` 读取。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `useFormItem` | `(options?: FormItemControlOptions) => ReturnType<typeof useFormItem>` | 在自定义表单控件内读取继承的尺寸、禁用、只读与语义状态（`mergedStatus`、`feedback`），并获取转发 `'change'`、`'input'`、`'focus'`、`'blur'`、`'clear'` 校验事件的 `eventHandlers`。 |
| `useFormErrorDescription` | `() => { id?: string; text?: string; describe: (ariaDescribedBy?: unknown) => string \| undefined }` | 将可见的表单错误或显式 `help` 文案关联合并到自定义控件的 `aria-describedby` 可访问描述上。 |
| `Form.setPropsDefaults` | `(defaults: Partial<FormProps>) => void` | 设置 `Form` 组件的全局默认属性。 |
| `FormItem.setPropsDefaults` | `(defaults: Partial<FormItemProps>) => void` | 设置 `FormItem`（同 `Form.Item.setPropsDefaults`）的全局默认属性。 |

## Types

```ts
import {
  mapFormValidateStatusToSemanticStatus,
  FormItem,
  Form,
  useFormErrorDescription,
  useFormItem,
  type FormBeforeFieldCommit,
  type FormColProps,
  type FormContentAlign,
  type FormEditingError,
  type FormEmits,
  type FormFieldData,
  type FormFieldEditMode,
  type FormFieldRule,
  type FormInstance,
  type FormItemAsteriskPosition,
  type FormItemControlOptions,
  type FormItemEventHandler,
  type FormItemInstance,
  type FormItemProps,
  type FormItemSlots,
  type FormItemValidateStatus,
  type FormLabelAlign,
  type FormLabelFlex,
  type FormLayout,
  type FormLayoutProps,
  type FormProps,
  type FormRule,
  type FormRules,
  type FormScrollOptions,
  type FormSlots,
  type FormSubmitError,
  type FormValidatedError,
  type FormValidateErrors,
  type FormValidateStatus,
  type FormValidateTrigger,
} from '@cedar-design/ui-react'
```

```ts
export type FormItemAsteriskPosition = "start" | "end"
export type FormItemValidateStatus = "success" | "warning" | "danger" | "validating"
export type FormSubmitError = FormValidatedError | FormEditingError
export type FormValidateStatus = FormItemValidateStatus
export type FormLayout = "horizontal" | "vertical" | "inline"
export type FormItemInstance = HTMLDivElement
export type FormFieldEditMode = NonNullable<FormProps["editMode"]>
export type FormBeforeFieldCommit = CommitGuard<unknown>
export type FormLabelAlign = "start" | "end"
export type FormContentAlign = "start" | "center" | "end"
export type FormColProps = ColProps
export type FormLabelFlex = string | number
export type FormRule = FormFieldRule
export type FormRules = Record<string, FormRule | FormRule[]>
```

## 使用说明与边界行为

- 校验器抛错或返回的 `Promise` 被拒绝时，失焦等事件触发的自动校验以及表单提交会通过所属窗口的 `reportError` 报告异常（环境不支持该方法时回退到控制台），加载反馈清理后仍可再次校验或提交；主动调用 `validate()`、`validateField()` 时，由调用者自行处理返回 `Promise` 的拒绝。
- 校验执行期间，若模型中的嵌套值或字段校验规则发生变化（包括原地修改规则对象并触发重新渲染），旧的校验结果不会更新字段反馈，也不会发布提交结果。提交校验期间打开字段延迟编辑器同样会使该次提交失效，即使编辑器在校验完成前已经关闭。
- 提交与重置由收到事件的原生 `form` 处理；对话框等弹层中通过 React Portal 渲染的独立表单各自处理自己的提交与重置，表单外的按钮可通过原生 `form` 属性关联到目标表单。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-form-error-text-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-form-extra-margin-bottom` | `var(--c-sys-space-2)` | `margin-bottom` |
| `--c-form-extra-margin-top` | `var(--c-sys-space-2)` | `margin-top` |
| `--c-form-extra-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-form-extra-text-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-form-feedback-icon-font-size` | `14px` | `font-size` |
| `--c-form-feedback-icon-right` | `9px` | `inset-inline-end` |
| `--c-form-feedback-loading-font-size` | `12px` | `font-size` |
| `--c-form-has-feedback-control-padding-right` | `28px` | `padding-inline-end` |
| `--c-form-inline-item-margin-bottom` | `var(--c-sys-space-4)` | `margin-bottom` |
| `--c-form-inline-item-margin-right` | `var(--c-sys-space-8)` | `margin-inline-end` |
| `--c-form-label-margin-right` | `var(--c-sys-space-6)` | `padding-inline-end` |
| `--c-form-label-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-form-line-height` | `var(--c-line-height)` | `line-height`, `padding-top` |
| `--c-form-required-symbol-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-form-required-symbol-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-form-size-lg-height` | `var(--c-size-lg)` | `line-height`, `min-height` |
| `--c-form-size-lg-item-margin-bottom` | `var(--c-sys-space-6)` | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-lg-label-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-form-size-md-height` | `var(--c-size-md)` | `line-height`, `min-height` |
| `--c-form-size-md-item-margin-bottom` | `var(--c-sys-space-6)` | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-md-label-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-form-size-sm-height` | `var(--c-size-sm)` | `line-height`, `min-height` |
| `--c-form-size-sm-item-margin-bottom` | `var(--c-sys-space-6)` | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-sm-label-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-form-size-xl-height` | `var(--c-size-xl)` | `line-height`, `min-height` |
| `--c-form-size-xl-item-margin-bottom` | `var(--c-sys-space-6)` | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-xl-label-font-size` | `var(--c-sys-font-size-lg)` | `font-size` |
| `--c-form-size-xs-height` | `var(--c-size-xs)` | `line-height`, `min-height` |
| `--c-form-size-xs-item-margin-bottom` | `var(--c-sys-space-6)` | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-xs-label-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-form-status-danger-background-color` | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-tonal-mix), var(--c-sys-color-surface-default))` | 组件样式 |
| `--c-form-status-danger-border-color` | `transparent` | 组件样式 |
| `--c-form-status-danger-background-color-focus` | `var(--c-sys-color-surface-default)` | 组件样式 |
| `--c-form-status-danger-border-color-focus` | `var(--c-sys-color-content-danger)` | 组件样式 |
| `--c-form-status-danger-focus-shadow-color` | `var(--c-color-danger-light-2)` | 组件样式 |
| `--c-form-status-danger-focus-shadow-size` | `var(--c-shadow-distance-none)` | 组件样式 |
| `--c-form-status-danger-background-color-hover` | `var(--c-color-danger-light-2)` | 组件样式 |
| `--c-form-status-danger-border-color-hover` | `transparent` | 组件样式 |
| `--c-form-status-danger-tip-icon-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-form-status-danger-tip-text-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-form-status-success-background-color` | `var(--c-sys-color-fill-subtle)` | 组件样式 |
| `--c-form-status-success-border-color` | `transparent` | 组件样式 |
| `--c-form-status-success-background-color-focus` | `var(--c-sys-color-surface-default)` | 组件样式 |
| `--c-form-status-success-border-color-focus` | `var(--c-sys-color-content-success)` | 组件样式 |
| `--c-form-status-success-focus-shadow-color` | `var(--c-color-success-light-2)` | 组件样式 |
| `--c-form-status-success-focus-shadow-size` | `var(--c-shadow-distance-none)` | 组件样式 |
| `--c-form-status-success-background-color-hover` | `var(--c-sys-color-fill-default)` | 组件样式 |
| `--c-form-status-success-border-color-hover` | `transparent` | 组件样式 |
| `--c-form-status-success-tip-icon-color` | `var(--c-sys-color-content-success)` | `color` |
| `--c-form-status-success-tip-text-color` | `var(--c-sys-color-content-success)` | `color` |
| `--c-form-status-validating-background-color` | `var(--c-sys-color-fill-subtle)` | 组件样式 |
| `--c-form-status-validating-border-color` | `transparent` | 组件样式 |
| `--c-form-status-validating-background-color-focus` | `var(--c-sys-color-surface-default)` | 组件样式 |
| `--c-form-status-validating-border-color-focus` | `var(--c-sys-color-action-primary)` | 组件样式 |
| `--c-form-status-validating-focus-shadow-color` | `var(--c-color-primary-light-2)` | 组件样式 |
| `--c-form-status-validating-focus-shadow-size` | `var(--c-shadow-distance-none)` | 组件样式 |
| `--c-form-status-validating-background-color-hover` | `var(--c-sys-color-fill-default)` | 组件样式 |
| `--c-form-status-validating-border-color-hover` | `transparent` | 组件样式 |
| `--c-form-status-validating-tip-icon-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-form-status-validating-tip-text-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-form-status-warning-background-color` | `var(--c-color-warning-light-1)` | 组件样式 |
| `--c-form-status-warning-border-color` | `transparent` | 组件样式 |
| `--c-form-status-warning-background-color-focus` | `var(--c-sys-color-surface-default)` | 组件样式 |
| `--c-form-status-warning-border-color-focus` | `var(--c-sys-color-content-warning)` | 组件样式 |
| `--c-form-status-warning-focus-shadow-color` | `var(--c-color-warning-light-2)` | 组件样式 |
| `--c-form-status-warning-focus-shadow-size` | `var(--c-shadow-distance-none)` | 组件样式 |
| `--c-form-status-warning-background-color-hover` | `var(--c-color-warning-light-2)` | 组件样式 |
| `--c-form-status-warning-border-color-hover` | `transparent` | 组件样式 |
| `--c-form-status-warning-tip-icon-color` | `var(--c-sys-color-content-warning)` | `color` |
| `--c-form-status-warning-tip-text-color` | `var(--c-sys-color-content-warning)` | `color` |
| `--c-form-tooltip-margin-left` | `var(--c-sys-space-2)` | `padding-inline-start` |
| `--c-form-tooltip-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-form-transition-duration-3` | `var(--c-sys-motion-duration-slow)` | `transition` |
| `--c-form-transition-duration-5` | `var(--c-transition-duration-5)` | `animation` |
| `--c-form-transition-timing-function-linear` | `var(--c-transition-timing-function-linear)` | `animation`, `transition` |
| `--c-form-vertical-label-margin-bottom` | `var(--c-sys-space-4)` | `margin-bottom`, `padding-top` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-form-error-text-font-size: var(--c-sys-font-size-xs);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
