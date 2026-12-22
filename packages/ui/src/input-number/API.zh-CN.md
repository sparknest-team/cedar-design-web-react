## API

从 `@cedar-design/ui-react/input-number` 导入 `InputNumber`、`InputNumberProps`、`InputNumberInstance` 和 `InputNumberHandle`。样式入口为 `@cedar-design/ui-react/input-number/style`。

### InputNumber Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控数值模型。 | `InputNumberValue`（`number \| null \| undefined`） | - |
| `defaultValue` | 非受控初始数值。 | `number` | - |
| `min` | 允许提交的最小值下界。输入编辑期间可保留中间过渡文本，正式提交时按有效边界与精度规范化。 | `number` | `-Infinity` |
| `max` | 允许提交的最大值上界。 | `number` | `Infinity` |
| `step` | 每次增减步进的正数间隔。 | `number` | `1` |
| `precision` | 小数保留位数（`0–100` 的整数），提交时按该精度四舍五入规范化。 | `number` | - |
| `formatter` | 接收规范化后的数值文本并格式化为展示文本；处理输入时若该回调同步替换值、锁定或卸载字段，本次编辑会取消。 | `(text: string) => string` | - |
| `parser` | 将用户输入的展示文本还原为可解析的数值文本；处理输入时若该回调同步替换值、锁定或卸载字段，本次编辑会取消。 | `(text: string) => string` | - |
| `mode` | 步进按钮布局模式：`'embed'` 与 `'button'` 提供增减按钮，`'input'` 使用无步进按钮的纯输入外观。 | `'embed' \| 'button' \| 'input'` | `'embed'` |
| `incrementButton` | 是否显示增加（加号/上箭头）步进按钮。 | `boolean` | `true` |
| `decrementButton` | 是否显示减少（减号/下箭头）步进按钮。 | `boolean` | `true` |
| `press` | 是否支持按住步进按钮连续重复步进；长按跟踪发起按下的指针，外层原生 `fieldset` 禁用时会立即结束长按，重新启用后须重新按下。 | `boolean` | `true` |
| `disableInput` | 是否禁止键盘直接输入文本（仍保留步进按钮操作）。 | `boolean` | `false` |
| `disableIncrement` | 是否单独禁用增加步进方向。 | `boolean` | `false` |
| `disableDecrement` | 是否单独禁用减少步进方向。 | `boolean` | `false` |
| `readOnly` | 是否将整个字段设为只读；未设置时继承分组或表单状态。 | `boolean` | - |
| `disabled` | 是否禁用整个字段；步进按钮使用输入框获得焦点后最新生效的数值和边界限制。 | `boolean` | - |
| `clearable` | 是否允许一键清空当前数值。 | `boolean` | `false` |
| `emptyValue` | 清空后产出的值，支持函数计算；直输模式下若该函数同步替换值、锁定或卸载字段，本次清空会取消。 | `InputNumberValue \| (() => InputNumberValue)` | - |
| `emptyValues` | 判定为空值的集合。 | `readonly unknown[]` | - |
| `modelEvent` | 控制模型更新通知时机（提交变更时或每次输入变化时）。 | `'change' \| 'input'` | `'change'` |
| `editMode` | 编辑模式；`'direct'` 直接原地编辑，`'click'` 与 `'dblclick'` 在弹层中编辑草稿并在确认后发布（连续步进后立即点击确认会提交最新草稿）。 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | 延迟编辑弹层的受控展开状态。 | `boolean` | - |
| `defaultOpen` | 延迟编辑弹层的非受控初始展开状态。 | `boolean` | `false` |
| `popupContainer` | 延迟编辑弹层的挂载位置；传 `false` 原地挂载。 | `PopupContainer` | - |
| `beforeCommit` | 提交前的守卫函数，可返回布尔值、`Promise` 或调用 `done`；被拒绝后允许用户修改并重试。 | `(payload: { value: InputNumberValue; previousValue: InputNumberValue }, done: BeforeHookDone, context: { signal: AbortSignal }) => BeforeHookResult` | - |
| `readPretty` | 是否启用只读阅读态展示。 | `boolean` | - |
| `emptyText` | 阅读态下空值的回退展示文案。 | `string` | - |
| `size` | 字段尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `variant` | 字段视觉外观变体。 | `'filled' \| 'outline' \| 'standard'` | - |
| `hint` | 是否启用浮动提示标签。 | `boolean` | - |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | 是否显示加载状态反馈。 | `boolean` | `false` |
| `loadingMode` | 加载指示器模式。 | `'default' \| 'line'` | `'default'` |
| `placeholder` | 未输入时的占位提示文本。 | `string` | - |
| `instanceRef` | 获取包含 `focus`、`blur`、`select` 和 `inputRef` 的组件操作句柄。 | `Ref<InputNumberHandle>` | - |

### InputNumber Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `prefix` | `ReactNode` | 输入框内部前侧装饰内容。 |
| `suffix` | `ReactNode` | 输入框内部后侧装饰内容。 |
| `plus` | `ReactNode` | 自定义增加步进按钮内部内容。 |
| `minus` | `ReactNode` | 自定义减少步进按钮内部内容。 |
| `prepend` | `ReactNode` | 字段外壳前部拼接内容。 |
| `append` | `ReactNode` | 字段外壳后部拼接内容。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空图标按钮渲染函数。 |
| `renderRead` | `(value: InputNumberValue, text: string) => ReactNode` | 自定义阅读态（`readPretty`）展示内容，接收当前数值与格式化文本。 |

### InputNumber Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: InputNumberValue) => void` | 模型数值更新时触发。 |
| `onInput` | `(value: InputNumberValue, text: string, event: Event) => void` | 文本键入时触发，接收当前解析数值、输入文本与原生事件。 |
| `onChange` | `(value: InputNumberValue, event: Event) => void` | 模型数值变更时触发，接收数值与触发事件。 |
| `onCommit` | `(value: InputNumberValue, event: Event) => void` | 数值完成提交规范化并经 `beforeCommit` 放行后触发。 |
| `onStep` | `(value: number, direction: 'plus' \| 'minus', event: Event) => void` | 步进操作成功更新数值后触发，同时接收步进方向（`'plus'` 或 `'minus'`）。 |
| `onCommitError` | `(error: unknown) => void` | 直接编辑模式下 `beforeCommit` 守卫抛出异常或返回被拒绝的 `Promise` 时触发。 |
| `onClear` | `(event: Event) => void` | 点击清空按钮完成清空时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层打开或关闭请求时触发。 |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | 原生输入框获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | 原生输入框失去焦点时触发。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | 原生输入框按键按下时触发。 |

### InputNumber Methods

`ref`（类型 `InputNumberInstance`，即 `HTMLInputElement`）指向原生输入元素；通过 `instanceRef`（类型 `InputNumberHandle`，同时提供只读 `inputRef`）可调用以下方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | 聚焦数字输入框（延迟编辑器收起时会请求打开编辑器并聚焦）。 |
| `blur` | `() => void` | 使数字输入框失去焦点。 |
| `select` | `() => void` | 选中输入框内的全部文本。 |

## Types

```ts
import {
  InputNumber,
  inputNumberModelEvents,
  type InputNumberEmits,
  type InputNumberExpose,
  type InputNumberFormatter,
  type InputNumberHandle,
  type InputNumberInstance,
  type InputNumberMode,
  type InputNumberModelEvent,
  type InputNumberParser,
  type InputNumberProps,
  type InputNumberSize,
  type InputNumberSlots,
  type InputNumberValue,
  type InputNumberVariant,
} from '@cedar-design/ui-react'
```

```ts
export type InputNumberHandle = InputHandle
export type InputNumberInstance = HTMLInputElement
export type InputNumberMode = NonNullable<InputNumberProps["mode"]>
export type InputNumberModelEvent = NonNullable<InputNumberProps["modelEvent"]>
export type InputNumberSize = NonNullable<InputNumberProps["size"]>
export type InputNumberVariant = NonNullable<InputNumberProps["variant"]>
export type InputNumberFormatter = NonNullable<InputNumberProps["formatter"]>
export type InputNumberParser = NonNullable<InputNumberProps["parser"]>
```

## CSS Variables

通过 `--c-input-number-*` 定制数字输入框，字段通用外观使用 FieldDecorator 的 `--c-field-*` 变量。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-input-number-addon-background-color` | `var(--c-sys-color-surface-muted)` | `background` |
| `--c-input-number-addon-border-color` | `var(--c-sys-color-border-default)` | `border` |
| `--c-input-number-addon-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-input-number-border-radius` | `var(--c-field-border-radius)` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--c-input-number-border-width` | `1px` | `border`, `border-bottom`, `border-end-end-radius`, `border-end-start-radius`, `border-inline-end`, `border-inline-start`, `border-start-end-radius`, `border-start-start-radius`, `border-top`, `margin-inline-start` |
| `--c-input-number-caret-color` | `var(--c-field-caret-color)` | `caret-color` |
| `--c-input-number-size-lg-step-button-width` | `var(--c-sys-control-height-lg)` | `width` |
| `--c-input-number-size-md-step-button-width` | `var(--c-sys-control-height-md)` | `width` |
| `--c-input-number-size-sm-step-button-width` | `var(--c-sys-control-height-sm)` | `width` |
| `--c-input-number-size-xl-step-button-width` | `var(--c-sys-control-height-xl)` | `width` |
| `--c-input-number-size-xs-step-button-width` | `var(--c-sys-control-height-xs)` | `width` |
| `--c-input-number-step-button-active-background-color` | `var(--c-sys-color-state-selected)` | `background` |
| `--c-input-number-step-button-background-color` | `var(--c-sys-color-surface-muted)` | `background` |
| `--c-input-number-step-button-border-color` | `var(--c-sys-color-border-subtle)` | `border-inline-end`, `border-inline-start`, `border-top` |
| `--c-input-number-step-button-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-input-number-step-button-disabled-color` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-input-number-step-button-hover-background-color` | `var(--c-sys-color-state-hover)` | `background` |
| `--c-input-number-step-button-icon-size` | `14px` | `font-size` |
| `--c-input-number-step-button-transition-duration` | `0.2s` | `transition` |
| `--c-input-number-step-button-width` | `var(--c-sys-control-height-md)` | `width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-input-number-addon-background-color: var(--c-sys-color-surface-muted);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
