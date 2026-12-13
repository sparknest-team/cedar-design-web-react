## InputNumber API

从 `@cedar-design/ui-react/input-number` 导入 `InputNumber`、`InputNumberProps`、`InputNumberInstance` 和 `InputNumberHandle`。样式入口为 `@cedar-design/ui-react/input-number/style`。

### InputNumber 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `InputNumberValue`（`number \| null \| undefined`） | - | 受控数值模型。 |
| `defaultValue` | `number` | - | 非受控初始数值。 |
| `min` | `number` | `-Infinity` | 允许提交的最小值下界。输入编辑期间可保留中间过渡文本，正式提交时按有效边界与精度规范化。 |
| `max` | `number` | `Infinity` | 允许提交的最大值上界。 |
| `step` | `number` | `1` | 每次增减步进的正数间隔。 |
| `precision` | `number` | - | 小数保留位数（`0–100` 的整数），提交时按该精度四舍五入规范化。 |
| `formatter` | `(text: string) => string` | - | 接收规范化后的数值文本并格式化为展示文本；处理输入时若该回调同步替换值、锁定或卸载字段，本次编辑会取消。 |
| `parser` | `(text: string) => string` | - | 将用户输入的展示文本还原为可解析的数值文本；处理输入时若该回调同步替换值、锁定或卸载字段，本次编辑会取消。 |
| `mode` | `'embed' \| 'button' \| 'input'` | `'embed'` | 步进按钮布局模式：`'embed'` 与 `'button'` 提供增减按钮，`'input'` 使用无步进按钮的纯输入外观。 |
| `incrementButton` | `boolean` | `true` | 是否显示增加（加号/上箭头）步进按钮。 |
| `decrementButton` | `boolean` | `true` | 是否显示减少（减号/下箭头）步进按钮。 |
| `press` | `boolean` | `true` | 是否支持按住步进按钮连续重复步进；长按跟踪发起按下的指针，外层原生 `fieldset` 禁用时会立即结束长按，重新启用后须重新按下。 |
| `disableInput` | `boolean` | `false` | 是否禁止键盘直接输入文本（仍保留步进按钮操作）。 |
| `disableIncrement` | `boolean` | `false` | 是否单独禁用增加步进方向。 |
| `disableDecrement` | `boolean` | `false` | 是否单独禁用减少步进方向。 |
| `readOnly` | `boolean` | - | 是否将整个字段设为只读；未设置时继承分组或表单状态。 |
| `disabled` | `boolean` | - | 是否禁用整个字段；步进按钮使用输入框获得焦点后最新生效的数值和边界限制。 |
| `clearable` | `boolean` | `false` | 是否允许一键清空当前数值。 |
| `emptyValue` | `InputNumberValue \| (() => InputNumberValue)` | - | 清空后产出的值，支持函数计算；直输模式下若该函数同步替换值、锁定或卸载字段，本次清空会取消。 |
| `emptyValues` | `readonly unknown[]` | - | 判定为空值的集合。 |
| `modelEvent` | `'change' \| 'input'` | `'change'` | 控制模型更新通知时机（提交变更时或每次输入变化时）。 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 编辑模式；`'direct'` 直接原地编辑，`'click'` 与 `'dblclick'` 在弹层中编辑草稿并在确认后发布（连续步进后立即点击确认会提交最新草稿）。 |
| `open` | `boolean` | - | 延迟编辑弹层的受控展开状态。 |
| `defaultOpen` | `boolean` | `false` | 延迟编辑弹层的非受控初始展开状态。 |
| `popupContainer` | `PopupContainer` | - | 延迟编辑弹层的挂载位置；传 `false` 原地挂载。 |
| `beforeCommit` | `(payload: { value: InputNumberValue; previousValue: InputNumberValue }, done: BeforeHookDone, context: { signal: AbortSignal }) => BeforeHookResult` | - | 提交前的守卫函数，可返回布尔值、`Promise` 或调用 `done`；被拒绝后允许用户修改并重试。 |
| `readPretty` | `boolean` | - | 是否启用只读阅读态展示。 |
| `emptyText` | `string` | - | 阅读态下空值的回退展示文案。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | 字段尺寸。 |
| `variant` | `'filled' \| 'outline' \| 'standard'` | - | 字段视觉外观变体。 |
| `hint` | `boolean` | - | 是否启用浮动提示标签。 |
| `error` | `boolean` | - | 是否展示错误状态外观。 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| `loading` | `boolean` | `false` | 是否显示加载状态反馈。 |
| `loadingMode` | `'default' \| 'line'` | `'default'` | 加载指示器模式。 |
| `placeholder` | `string` | - | 未输入时的占位提示文本。 |
| `instanceRef` | `Ref<InputNumberHandle>` | - | 获取包含 `focus`、`blur`、`select` 和 `inputRef` 的组件操作句柄。 |

### 渲染属性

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

### 事件回调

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

### 实例方法

`ref`（类型 `InputNumberInstance`，即 `HTMLInputElement`）指向原生输入元素；通过 `instanceRef`（类型 `InputNumberHandle`，同时提供只读 `inputRef`）可调用以下方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | 聚焦数字输入框（延迟编辑器收起时会请求打开编辑器并聚焦）。 |
| `blur` | `() => void` | 使数字输入框失去焦点。 |
| `select` | `() => void` | 选中输入框内的全部文本。 |
