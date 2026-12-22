## API

从 `@cedar-design/ui-react/input` 导入 `Input`、`InputPassword`、`InputGroup`、`InputGroupLabel` 及相关类型，从 `@cedar-design/ui-react/input/style` 导入样式。

### Input Props

`className` 与 `style` 应用于外层包装节点；`name`、`id`、`aria-*`、`data-*` 等原生元数据透传到实际 `<input>` 元素。处于加载或等待延迟提交状态时会自动设置 `aria-busy`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控文本值，可传字符串或 `null`；原生表单重置会丢弃正在进行中的输入法组字内容。 | `string \| null` | - |
| `defaultValue` | 非受控初始值（省略 `value` 时生效）。 | `string` | `""` |
| `type` | 原生输入类型；设为 `'number'` 时仍返回字符串文本模型。 | `'text' \| 'password' \| 'number' \| 'tel' \| 'email'` | `'text'` |
| `size` | 输入框尺寸；依次读取 `Input`、`Input.Group`、`Form.Item`、`Form` 和 `ConfigProvider`，优先采用最接近字段的配置。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `variant` | 输入框外观变体；优先采用最接近字段的配置，默认 `'outline'`。 | `'filled' \| 'outline' \| 'standard'` | - |
| `disabled` | 依次读取 `Input`、`Input.Group`、`Form.Item` 和 `Form`。原生 `fieldset` 禁用输入框期间，迟到的输入法结果不会改写当前值；同时延迟编辑层会关闭并丢弃草稿，等待中的提交会取消（首个 `legend` 内的控件遵循原生例外）。 | `boolean` | - |
| `readOnly` | 依次读取 `Input`、`Input.Group`、`Form.Item` 和 `Form`。只读输入框仍可获得焦点；输入法组字期间切换到禁用或只读会丢弃未完成的组字文本并保留已接受的值。 | `boolean` | - |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `hint` | 是否启用浮动占位提示（存在外层表单标签时自动抑制重复浮动标签）。 | `boolean` | - |
| `placeholder` | 原生输入提示文本。 | `string` | - |
| `autoFocus` | 挂载时是否请求初始焦点。 | `boolean` | `false` |
| `enterKeyHint` | 移动端软键盘回车键提示。 | `InputHTMLAttributes<HTMLInputElement>['enterKeyHint']` | - |
| `clearable` | 字段可编辑且非空时是否显示清空按钮。 | `boolean` | `false` |
| `emptyValue` | 指定清空操作产出的目标值。 | `string \| null \| (() => string \| null)` | - |
| `emptyValues` | 整体覆盖继承的空值列表，用于空态展示与表单必填校验。 | `readonly unknown[]` | - |
| `emptyText` | 阅读态（`readPretty`）下空值的回退文本。 | `string` | - |
| `maxLength` | 正数限制最大输入长度；对象形式设置 `errorOnly: true` 时仅提示超长错误而不截断文本。 | `number \| { length: number; errorOnly?: boolean }` | `0` |
| `showWordLimit` | 是否在尾部显示字数统计。 | `boolean` | `false` |
| `wordLength` | 自定义计数单位时的长度计算函数；直输过程中若该函数同步换值、锁定或卸载输入框，本次编辑会取消。 | `(value: string) => number` | - |
| `wordSlice` | 与 `wordLength` 配套的自定义截断函数；直输过程中若同步换值、锁定或卸载输入框，本次编辑会取消。 | `(value: string, maxLength: number) => string` | - |
| `modelModifiers` | 配置 `{ trim: true }` 可在模型更新与提交时统一去除首尾空白。 | `{ trim?: boolean }` | `{}` |
| `loading` | 显示等待反馈，期间输入框仍可继续编辑。 | `boolean` | `false` |
| `loadingMode` | 等待反馈样式（行内旋转指示器或底部进度线）。 | `'default' \| 'line'` | `'default'` |
| `editMode` | 编辑模式；直接模式在字段内编辑，设为 `'click'` 或 `'dblclick'` 打开延迟弹层编辑器。 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | 延迟编辑器的受控显隐状态。 | `boolean` | - |
| `defaultOpen` | 延迟编辑器的非受控初始显隐状态。 | `boolean` | `false` |
| `popupContainer` | 延迟编辑器的传送挂载容器；传 `false` 时原地渲染。 | `string \| HTMLElement \| false` | - |
| `beforeCommit` | 通过返回值或 `done(allowed)` 批准或拒绝延迟编辑草稿，上下文提供 `AbortSignal`。 | `(payload: { value: string \| null; previousValue: string \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal }) => void \| boolean \| Promise<void \| boolean>` | - |
| `readPretty` | 是否切换为只读阅读态展示。 | `boolean` | - |
| `name` | 透传到原生 `<input>` 的表单字段名称。 | `string` | - |
| `id` | 透传到原生 `<input>` 的元素 ID。 | `string` | - |
| `ariaLabel` | 输入框可访问名称的驼峰属性别名。 | `string` | - |
| `instanceRef` | 获取组件控制句柄（含 `focus()`、`blur()`、`select()` 和 `inputRef`），延迟编辑器收起时也可调用。 | `Ref<InputHandle>` | - |

### Input Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `prefix` | `ReactNode` | 在原生输入前渲染的前缀内容；该内容用于命名或说明输入时，请使用原生 `<label>` 或 ARIA 属性建立关联。 |
| `suffix` | `ReactNode` | 在原生输入后渲染的后缀内容；用于命名或说明输入时请通过原生 `<label>` 或 ARIA 建立关联。 |
| `loadingIcon` | `ReactNode` | `loadingMode="default"` 时的自定义行内加载图标。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮渲染函数，接收 `{ clear, buttonProps }` 以构建可访问清空按钮。 |
| `renderRead` | `(value: string \| null) => ReactNode` | 自定义阅读态（`readPretty`）展示内容，接收当前字符串或 `null`。 |

### Input Events

取消延迟弹层编辑后，旧的输入、粘贴、按键和输入法事件不会继续触发回调，正在进行中的输入法组合文本也会一并丢弃。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | 发布建议模型值；直接输入随文本修改实时发布，延迟编辑在确认后发布。 |
| `onChange` | `(value: string \| null, event: SyntheticEvent<HTMLInputElement> \| SyntheticEvent<HTMLButtonElement>) => void` | 用 React 合成事件通知同一次模型变更（清空或确认时的事件源可能来自按钮）。 |
| `onCommit` | `(value: string \| null, event: SyntheticEvent<HTMLInputElement> \| SyntheticEvent<HTMLButtonElement>) => void` | 通知已提交的值，包括修改后的失焦、`Enter` 提交、清空或已获准的延迟编辑草稿。 |
| `onInput` | `(event: FormEvent<HTMLInputElement>) => void` | 随原生输入交互触发。 |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | 原生输入框获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | 原生输入框失去焦点时触发。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | 原生输入框按键按下时触发。 |
| `onPressEnter` | `(event: KeyboardEvent<HTMLInputElement>) => void` | 按下 `Enter` 键时的专用通知回调。 |
| `onClear` | `(event: SyntheticEvent<HTMLButtonElement>) => void` | 通知清空操作。直输模式下，若 `onClear` 或 `emptyValue` 函数同步换值、禁用、设为只读或卸载输入框，本次清空会取消。 |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 在外层包装节点上监听点击，可接收内部交互元素的点击冒泡。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑器请求打开或关闭时触发。 |

### Input Methods

`ref`（类型 `InputInstance`，即 `HTMLInputElement`）直接指向原生输入框；通过 `instanceRef`（类型 `InputHandle`，同时包含只读 `inputRef` 属性）可调用以下方法，即使在延迟编辑器收起时也可调用并请求打开编辑器。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | 聚焦输入框（延迟编辑收起时会请求展开编辑器并聚焦）。 |
| `blur` | `() => void` | 使当前输入框失去焦点。 |
| `select` | `() => void` | 选中输入框内的全部文本（延迟编辑收起时会请求展开编辑器并全选）。 |

### InputPassword Props

`Input.Password` 与 `InputPassword` 指向同一密码输入组件，接受除 `type` 外的全部 `Input` 属性与 `ref`（`type` 由密码组件内部管理）。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `visibility` | 受控控制明文可见性；受控模式下由父组件响应回调更新 `visibility`。 | `boolean` | - |
| `defaultVisibility` | 非受控初始明文可见性。 | `boolean` | `false` |
| `visibilityToggle` | 是否显示右侧显隐切换按钮；外层 `fieldset` 禁用时，切换按钮遵循原生禁用规则（含首个 `legend` 的例外）。 | `boolean` | `true` |

### InputPassword Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onVisibilityChange` | `(visible: boolean) => void` | 点击显隐切换按钮时率先报告拟更新的可见性布尔值。 |
| `onVisibilityUpdate` | `(visible: boolean) => void` | 紧随 `onVisibilityChange` 报告拟更新的可见性布尔值。 |

### InputPassword Methods

`ref`（类型 `InputPasswordInstance`，即 `HTMLInputElement`）指向底层原生密码输入框元素。

### InputGroup Props

`Input.Group` 与 `InputGroup` 用于组合相邻输入与操作控件（默认 `role="group"`），并为子控件提供可被子控件自身覆盖的默认值。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `size` | 为组内子控件提供的默认尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `variant` | 为组内子控件提供的默认外观变体。 | `'filled' \| 'outline' \| 'standard'` | - |
| `disabled` | 为组内子控件提供的默认禁用状态。 | `boolean` | - |
| `status` | 组合内输入控件继承的语义色彩状态 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | 为组内子控件提供的默认只读状态。 | `boolean` | - |
| `hint` | 为组内子控件提供的默认浮动提示设置。 | `boolean` | - |

### InputGroup Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 组合排布的子级输入框、按钮或 `InputGroupLabel`。 |

### InputGroup Methods

`ref`（类型 `InputGroupInstance`，即 `HTMLDivElement`）指向输入组外层根 `div` 元素。

### InputGroupLabel Slots

可通过 `Input.GroupLabel` 或 `InputGroupLabel` 渲染组内标签内容并透传原生 `span` 属性；用作字段名称时，请通过原生 `<label>` 或 ARIA 属性与实际输入元素建立无障碍关联。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 组标签内渲染的文本或图标内容。 |

### InputGroupLabel Methods

`ref`（类型 `InputGroupLabelInstance`，即 `HTMLSpanElement`）指向组标签原生 `span` 元素。

## Types

```ts
import {
  InputPassword,
  InputGroup,
  InputGroupLabel,
  Input,
  type InputEmits,
  type InputExpose,
  type InputGroupInstance,
  type InputGroupLabelInstance,
  type InputGroupProps,
  type InputGroupSlots,
  type InputHandle,
  type InputInstance,
  type InputMaxLength,
  type InputPasswordEmits,
  type InputPasswordExpose,
  type InputPasswordInstance,
  type InputPasswordProps,
  type InputPasswordSlots,
  type InputProps,
  type InputSlots,
  type InputType,
  type InputVariant,
  type WordLength,
  type WordSlice,
} from '@cedar-design/ui-react'

import {
  type InputClearIconScope,
} from '@cedar-design/ui-react/input'
```

```ts
export type InputType = (typeof inputTypes)[number]
export type InputVariant = (typeof inputVariants)[number]
export type InputMaxLength = number | { length: number
export type WordLength = (value: string) => number
export type WordSlice = (value: string, maxLength: number) => string
export type InputInstance = HTMLInputElement
export type InputPasswordInstance = HTMLInputElement
export type InputGroupInstance = HTMLDivElement
export type InputGroupLabelInstance = HTMLSpanElement
export type InputPasswordSlots = InputSlots
```

## CSS Variables

统一光标色通过 `--c-field-caret-color` 设置（默认 `currentColor`）；本组件可用 `--c-input-caret-color` 单独覆盖，默认 `var(--c-field-caret-color)`。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-input-caret-color` | `var(--c-field-caret-color)` | `caret-color` |
| `--c-input-control-font-size` | `inherit` | `font-size` |
| `--c-input-control-height` | `auto` | `height` |
| `--c-input-control-line-height` | `inherit` | `line-height` |
| `--c-input-control-padding-horizontal` | `0` | `padding` |
| `--c-input-counter-color` | `var(--c-field-suffix-text-color)` | `color` |
| `--c-input-counter-font-size` | `12px` | `font-size` |
| `--c-input-feedback-danger-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-input-feedback-duration` | `1s` | `animation` |
| `--c-input-feedback-success-color` | `var(--c-sys-color-content-success)` | `color` |
| `--c-input-feedback-validating-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-input-feedback-warning-color` | `var(--c-sys-color-content-warning)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-input-caret-color: var(--c-field-caret-color);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
