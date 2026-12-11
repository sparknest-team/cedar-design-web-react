## VerificationCode API

从 `@cedar-design/ui-react/verification-code` 导入 `VerificationCode`、`VerificationCodeProps`、`VerificationCodeInstance` 及相关类型（`VerificationCodeType`、`VerificationCodeAlign`、`VerificationCodeVariant`、`VerificationCodeFormatter`、`VerificationCodeSeparator`）。样式入口为 `@cedar-design/ui-react/verification-code/style`。

根元素支持透传原生 `HTMLAttributes<HTMLDivElement>`（如 `aria-label`、`aria-labelledby`、`aria-describedby`）。首个原生输入格声明 `autocomplete="one-time-code"`，其余格使用 `off`。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string \| null` | `-` | 受控验证码字符串值；需要保留前导零时请使用字符串。 |
| `defaultValue` | `string` | `''` | 非受控模式下的初始字符串码值。 |
| `length` | `number` | `6` | 输入格数量（大于 `0` 的整数）。 |
| `type` | `'digit' \| 'text' \| 'alphanumeric'` | `'digit'` | 允许输入的字符类型（`VerificationCodeType`）。 |
| `formatter` | `(inputValue: string, index: number, value: string) => string \| boolean` | `-` | 字符格式化与过滤函数（`VerificationCodeFormatter`）；返回字符串替换当前格字符，返回 `false` 忽略本次字符。 |
| `masked` | `boolean` | `false` | 是否遮蔽已输入字符。 |
| `maskSymbol` | `string` | `'•'` | 开启 `masked` 时用于展示的遮蔽符（取首个字符）。 |
| `gutter` | `number \| string` | `-` | 相邻输入格之间的间距（数字按 `px` 计算）。 |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | 输入格组在容器内的对齐方式（`VerificationCodeAlign`）。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 输入格尺寸（可继承外层 `Form` 尺寸）。 |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | 输入格外观变体（`VerificationCodeVariant`）。 |
| `disabled` | `boolean` | `-` | 是否禁用（默认继承表单 `disabled` 状态）。 |
| `readOnly` | `boolean` | `-` | 是否只读（默认继承表单 `readOnly` 状态）。 |
| `error` | `boolean` | `-` | 是否显示错误状态（默认继承表单校验错误状态）。 |
| `ariaLabel` | `string` | `-` | 为验证码组提供无障碍名称（也可通过原生 `aria-label` 设置）；带名称时单格无障碍名称会自动包含位置（如 `1/6`）。 |
| `autoFocus` | `boolean` | `false` | 挂载后是否自动聚焦到首个待输入格。 |
| `allowPaste` | `boolean` | `true` | 是否允许在输入格内粘贴填充验证码。 |
| `pasteTransform` | `(text: string) => string` | `-` | 粘贴文本在按 `type` 过滤前的转换函数。 |
| `textColor` | `string` | `-` | 自定义单格输入文字颜色。 |
| `focusColor` | `string` | `-` | 自定义单格聚焦边框或高亮颜色。 |
| `blurColor` | `string` | `-` | 自定义单格失焦颜色。 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 编辑模式：`'direct'` 直接原地编辑；`'click'` 与 `'dblclick'` 通过弹层编辑草稿并在确认后发布。取消编辑后，紧随其后的旧输入和粘贴事件也会被丢弃。 |
| `open` | `boolean` | `-` | 弹层编辑模式下的受控弹层状态。 |
| `defaultOpen` | `boolean` | `false` | 弹层编辑模式下的非受控初始弹层状态。 |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | 弹层编辑面板的挂载位置；传 `false` 时就地挂载。 |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | 弹层编辑模式的触发区域。 |
| `placeholder` | `string` | `-` | 弹层编辑触发器为空时的占位文本。 |
| `beforeCommit` | `CommitGuard<string \| null>` | `-` | 弹层编辑提交守卫，接收 `{ value, previousValue }`、`done` 和 `{ signal, event }`（包含取消信号），可同步返回布尔值、返回 `Promise` 或调用 `done` 决定是否放行。 |
| `clearable` | `boolean` | `false` | 是否在弹层编辑面板内显示清空动作按钮。 |
| `emptyValue` | `string \| null \| (() => string \| null)` | `-` | 弹层编辑内执行清空动作时的目标值；未设置时回退至 `defaultValue`。 |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | 为只读呈现（`readPretty`）、弹层摘要与表单配置的空值集合。 |
| `readPretty` | `boolean` | `-` | 是否启用只读展示态（默认继承表单 `readPretty`）。 |
| `emptyText` | `string` | `'-'` | 只读展示态或弹层触发器在值为空时的占位文案。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `separator` | `(index: number, character: string) => ReactNode` | 自定义相邻输入格之间的分隔内容，接收当前格索引（`0` 至 `length - 2`）和对应字符（`VerificationCodeSeparator`）。 |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | 只读展示态（`readPretty`）下的自定义渲染函数，接收原始码值与格式化后的展示文本。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | 验证码值变化时触发。 |
| `onChange` | `(value: string \| null) => void` | 验证码值变化时触发。 |
| `onFinish` | `(value: string) => void` | 完整长度码值被接受后报告最终字符串；受控 `value` 模式下需要父组件接受更新后才会触发。 |
| `onInput` | `(character: string, index: number, event: Event) => void` | 单次输入修改字符时触发，接收当前格字符、格索引和原生事件。 |
| `onPaste` | `(value: string, event: ClipboardEvent) => void` | 粘贴时触发，接收转换并按 `type` 过滤后的字符串与原生 `ClipboardEvent`。 |
| `onOpenChange` | `(open: boolean) => void` | 弹层编辑面板开关状态请求变更时触发。 |
| `onFocus` | `(event: FocusEvent<HTMLDivElement>) => void` | 焦点从外部进入验证码组时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLDivElement>) => void` | 焦点离开整个验证码组时触发。 |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 点击非禁用状态的验证码组时触发。 |

### 实例方法

通过 `ref` 获取 `VerificationCodeInstance`（别名 `VerificationCodeExpose`）：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦指定输入格，`index` 从 `0` 起；省略时自动定位到第一个空格或最后一格（弹层编辑未打开时调用会先请求打开弹层）。 |
| `blur` | `() => void` | 使验证码组内当前聚焦的输入格失焦。 |
| `reset` | `() => void` | 在非只读、非禁用且未处于输入法合成状态时将验证码清空重置。 |
