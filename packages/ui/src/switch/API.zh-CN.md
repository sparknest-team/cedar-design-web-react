## Switch API

从 `@cedar-design/ui-react/switch` 导入 `Switch`、`SwitchProps`、`SwitchValue`、`SwitchSize`、`SwitchVariant`、`SwitchInstance`、`SwitchBeforeChange`。按需样式入口为 `@cedar-design/ui-react/switch/style`。

在 `onClick` 中调用 `event.preventDefault()` 会取消本次切换（鼠标点击、`Enter` 和空格键激活均适用），取消后不会执行 `beforeChange`。渲染到开关按钮 DOM 外的 Portal 内容可独立接收点击、按键和焦点事件。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `SwitchValue \| null` | `-` | 受控开关状态值，支持布尔值、字符串或数字（`SwitchValue = string \| number \| boolean`）。 |
| `defaultValue` | `SwitchValue` | `uncheckedValue` | 非受控模式下的初始状态值，未设置时回退到 `uncheckedValue`。 |
| `checkedValue` | `SwitchValue` | `true` | 开启状态对应的值，支持布尔值、字符串或数字。 |
| `uncheckedValue` | `SwitchValue` | `false` | 关闭状态对应的值，支持布尔值、字符串或数字。 |
| `shape` | `'default' \| 'rounded' \| 'pill'` | `'default'` | 轨道与滑块的圆角形态。 |
| `variant` | `'default' \| 'outline' \| 'tonal' \| 'line'` | `'default'` | 开关视觉外观变体。 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 开关尺寸；未显式传入时继承上下文尺寸（`xs` 映射为 `sm`，`xl` 映射为 `lg`）。 |
| `status` | `SemanticStatus` | `undefined` | 开启状态的语义色彩状态；省略保持默认外观。 |
| `ripple` | `boolean` | `true` | 是否在切换激活时开启滑块水波纹反馈。 |
| `handleElevation` | `boolean \| number` | `true` | 滑块阴影层级；`true` 等同于 `2`，`false` 为无阴影，传入数字时限制在 `0–24`。 |
| `checkedColor` | `string` | `-` | 开启状态下的自定义轨道颜色。 |
| `uncheckedColor` | `string` | `-` | 关闭状态下的自定义轨道颜色。 |
| `loadingColor` | `string` | `-` | 加载指示器的自定义颜色。 |
| `disabled` | `boolean` | `false` | 是否禁用开关；禁用时阻止激活。 |
| `readOnly` | `boolean` | `false` | 是否只读；只读状态下阻止值切换，但仍可聚焦并触发 `onClick` 通知。 |
| `loading` | `boolean` | `false` | 是否处于加载状态；加载时阻止激活，并用加载指示器替换滑块图标。 |
| `aria-label` | `string` | `-` | 无可见关联标签时的纯图标开关无障碍名称。 |
| `beforeChange` | `SwitchBeforeChange` | `-` | 切换前拦截函数，签名为 `(payload: { value: SwitchValue; previousValue: SwitchValue \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => boolean \| void \| Promise<boolean \| void>`。可同步返回布尔值、返回 Promise 或调用 `done` 完成检查；返回 `false` 或拒绝时取消切换，等待期间阻止重复激活。 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 字段编辑模式；`click` 或 `dblclick` 启用延迟弹层编辑。弹层打开后连续操作会逐次更新最新草稿；取消弹层后，已排队的点击和按键事件会被丢弃。 |
| `open` | `boolean` | `-` | 延迟编辑模式下弹层的受控展开状态。 |
| `defaultOpen` | `boolean` | `false` | 延迟编辑模式下弹层的非受控初始展开状态。 |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | 延迟编辑弹层的挂载容器，传 `false` 时在原位挂载。 |
| `beforeCommit` | `(payload: { value: SwitchValue \| null; previousValue: SwitchValue \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => boolean \| void \| Promise<boolean \| void>` | `-` | 延迟编辑确认提交前的校验守卫。 |
| `clearable` | `boolean` | `false` | 延迟编辑模式下是否允许清除字段值。 |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | 判定为空值的集合，用于阅读态与字段空态展示。 |
| `emptyValue` | `SwitchValue \| null \| (() => SwitchValue \| null)` | `uncheckedValue` | 清除操作写入的空值或空值工厂函数；未传时回退到 `uncheckedValue`。 |
| `readPretty` | `boolean` | `false` | 是否启用阅读态展示。 |
| `emptyText` | `string` | `'-'` | 阅读态或延迟编辑触发器在值为空时显示的占位文本。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `checkedText` | `ReactNode` | 开启状态下的轨道内文字；在 `variant="line"` 或 `size="sm"` 时隐藏。 |
| `uncheckedText` | `ReactNode` | 关闭状态下的轨道内文字；在 `variant="line"` 或 `size="sm"` 时隐藏。 |
| `checkedIcon` | `ReactNode` | 开启状态下的滑块图标；加载或 `beforeChange` 等待期间会被加载动画替换。 |
| `uncheckedIcon` | `ReactNode` | 关闭状态下的滑块图标；加载或 `beforeChange` 等待期间会被加载动画替换。 |
| `renderRead` | `(value: SwitchValue \| null) => ReactNode` | 自定义 `readPretty` 阅读态的渲染内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement> \| KeyboardEvent<HTMLButtonElement>) => void` | 允许的指针点击或键盘（`Enter` / 空格）激活时首先触发。输入法组字期间，`Enter` 和空格交由输入法处理，不触发开关激活。 |
| `onValueChange` | `(value: SwitchValue \| null) => void` | 新值通过拦截并被接受后触发，先于 `onChange` 调用。 |
| `onChange` | `(value: SwitchValue \| null, event: Event) => void` | 新值被接受后在 `onValueChange` 之后触发，同时接收触发切换的原生事件。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层请求打开或关闭时触发。 |
| `onFocus` | `(event: FocusEvent<HTMLButtonElement>) => void` | 开关按钮获得焦点时触发（忽略按钮外 Portal 冒泡事件）。 |
| `onBlur` | `(event: FocusEvent<HTMLButtonElement>) => void` | 开关按钮失去焦点时触发（忽略按钮外 Portal 冒泡事件）。 |

### 实例引用

`ref`（类型 `SwitchInstance`，即 `HTMLButtonElement`）在 `editMode="direct"` 直排模式下指向原生 `<button>` 元素；在 `click` 或 `dblclick` 延迟编辑模式下指向弹层编辑器内已挂载的开关按钮元素。
