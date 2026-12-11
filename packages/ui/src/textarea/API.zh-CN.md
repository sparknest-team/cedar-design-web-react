## Textarea API

从 `@cedar-design/ui-react/textarea` 导入 `Textarea`、`TextareaProps`、`TextareaInstance`、`TextareaHandle`、`TextareaAutoSize`、`TextareaMaxLength`、`TextareaVariant`、`WordLength` 和 `WordSlice`。样式入口为 `@cedar-design/ui-react/textarea/style`。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string \| null` | `-` | 受控文本值。原生表单重置（`form.reset()`）会丢弃正在进行中的输入法组字内容。 |
| `defaultValue` | `string` | `''` | 非受控模式下的初始文本值。 |
| `rows` | `number \| string` | `-` | 原生多行行数，接收正整数或正整数字符串。 |
| `autoSize` | `boolean \| { minRows?: number; maxRows?: number }` | `false` | 开启随内容自适应高度，可通过对象限定 `minRows` 与 `maxRows`。 |
| `resize` | `boolean` | `true` | 是否允许原生纵向拖拽调整文本域高度。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 控件尺寸。 |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | 装饰框外观变体。 |
| `disabled` | `boolean` | `false` | 是否禁用文本域。输入法组字期间切换为禁用会丢弃未完成的组字文本，保留已接受的值。 |
| `readOnly` | `boolean` | `false` | 是否只读。输入法组字期间切换为只读会丢弃未完成的组字文本，保留已接受的值。 |
| `error` | `boolean` | `false` | 是否显示错误状态样式（未显式传入时继承表单字段校验状态）。 |
| `hint` | `boolean` | `false` | 是否启用浮动提示标签布局。 |
| `line` | `boolean` | `true` | 是否显示底部装饰线。 |
| `loading` | `boolean` | `false` | 是否显示加载状态指示器。 |
| `loadingMode` | `'default' \| 'line'` | `'default'` | 加载反馈样式模式。 |
| `placeholder` | `string` | `-` | 输入占位提示文本。 |
| `textColor` | `string` | `-` | 自定义输入文本颜色。 |
| `focusColor` | `string` | `-` | 聚焦状态下的自定义高亮颜色。 |
| `blurColor` | `string` | `-` | 非聚焦状态下的自定义边框或线条颜色。 |
| `ariaLabel` | `string` | `-` | 输入区的无障碍名称快捷属性。 |
| `aria-label` | `string` | `-` | 原生无障碍名称属性，用于为输入区命名。 |
| `aria-describedby` | `string` | `-` | 原生无障碍描述关联 ID，会自动与表单字段描述和错误提示合并。 |
| `maxLength` | `number \| { length: number; errorOnly?: boolean }` | `0` | 最大字符长度限制；对象形式开启 `errorOnly` 时保留超出长度的输入文本并呈现错误态。 |
| `showWordLimit` | `boolean` | `false` | 是否显示字数统计。 |
| `wordLength` | `(value: string) => number` | `-` | 自定义字数计算函数。直输模式下，若该函数同步替换受控值、锁定（禁用/只读）或卸载文本域，本次编辑会被取消。 |
| `wordSlice` | `(value: string, maxLength: number) => string` | `-` | 自定义超出长度时的裁剪函数。直输模式下，若该函数同步替换受控值、锁定或卸载文本域，本次编辑会被取消。 |
| `modelModifiers` | `{ trim?: boolean }` | `{}` | 文本模型修饰器配置（如提交时去除首尾空白）。 |
| `clearable` | `boolean` | `false` | 是否显示一键清空按钮。 |
| `emptyValue` | `string \| null \| (() => string \| null)` | `-` | 清空操作写入的值或计算函数。直输模式下，若该函数同步替换值、锁定或卸载文本域，本次清空会被取消。 |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | 视为空值的集合。 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 编辑模式：`direct` 原位直接编辑；`click` 或 `dblclick` 打开弹层编辑，弹层内按 `Enter` 换行，按 `Ctrl+Enter` 或 `Command+Enter` 确认草稿。取消弹层编辑会丢弃排队的旧文本事件和未完成的输入法组字。 |
| `open` | `boolean` | `-` | 延迟编辑模式下弹层的受控打开状态。 |
| `defaultOpen` | `boolean` | `false` | 延迟编辑模式下弹层的非受控初始打开状态。 |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | 延迟编辑弹层的挂载目标容器，传 `false` 时原位挂载。 |
| `beforeCommit` | `(payload: { value: string \| null; previousValue: string \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal }) => void \| boolean \| Promise<void \| boolean>` | `-` | 提交守卫，接收 `value`、`previousValue`、`done` 与取消信号 `signal`，可同步返回布尔值、返回 Promise 或调用 `done` 决定是否放行。 |
| `readPretty` | `boolean` | `false` | 是否切换为纯阅读展示态。 |
| `emptyText` | `string` | `'-'` | 阅读态或延迟编辑触发器在值为空时展示的文本。 |
| `instanceRef` | `Ref<TextareaHandle>` | `-` | 获取命令式控制句柄 `TextareaHandle`（含 `textareaRef` 及聚焦、全选、失焦方法）。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `prefix` | `ReactNode` | 文本域装饰框内的前缀节点。 |
| `suffix` | `ReactNode` | 文本域装饰框内的后缀节点。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮渲染函数，`scope` 提供 `{ clear, buttonProps }`。 |
| `renderRead` | `(value: string \| null, text: string) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | 文本值更新时触发，接收更新后的组件值。 |
| `onInput` | `(event: FormEvent<HTMLTextAreaElement>) => void` | 原生多行输入事件对应的 React 回调。 |
| `onChange` | `(value: string \| null, event: SyntheticEvent<HTMLElement>) => void` | 文本值变更时触发，接收组件值和对应合成事件。 |
| `onCommit` | `(value: string \| null, event: SyntheticEvent<HTMLElement>) => void` | 失焦或弹层确认提交时触发，接收提交后的组件值和事件。 |
| `onClear` | `(event: SyntheticEvent<HTMLButtonElement>) => void` | 点击清空按钮时触发。直输模式下，若 `onClear` 同步替换受控值、锁定或卸载文本域，本次清空会被取消。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层请求打开或关闭时触发。 |
| `onFocus` | `(event: FocusEvent<HTMLTextAreaElement>) => void` | 原生 `textarea` 获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLTextAreaElement>) => void` | 原生 `textarea` 失去焦点时触发。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLTextAreaElement>) => void` | 原生 `textarea` 按下按键时触发。 |

### 实例方法

`ref`（类型 `TextareaInstance`，即 `HTMLTextAreaElement`）直接指向已挂载的原生 `<textarea>` 元素。通过 `instanceRef` 获取的 `TextareaHandle` 除只读属性 `textareaRef: HTMLTextAreaElement | null` 外，还提供以下实例方法（延迟编辑未展开时调用 `focus` 或 `select` 会请求打开弹层并在挂载后执行）：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | 聚焦内部原生 `<textarea>` 元素。 |
| `select` | `() => void` | 选中文本域内的全部文本。 |
| `blur` | `() => void` | 使内部原生 `<textarea>` 失去焦点。 |
