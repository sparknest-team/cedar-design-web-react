## API

从 `@cedar-design/ui-react/verification-code` 导入 `VerificationCode`、`VerificationCodeProps`、`VerificationCodeInstance` 及相关类型（`VerificationCodeType`、`VerificationCodeAlign`、`VerificationCodeVariant`、`VerificationCodeFormatter`、`VerificationCodeSeparator`）。样式入口为 `@cedar-design/ui-react/verification-code/style`。

根元素支持透传原生 `HTMLAttributes<HTMLDivElement>`（如 `aria-label`、`aria-labelledby`、`aria-describedby`）。首个原生输入格声明 `autocomplete="one-time-code"`，其余格使用 `off`。

### VerificationCode Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控验证码字符串值；需要保留前导零时请使用字符串。 | `string \| null` | `-` |
| `defaultValue` | 非受控模式下的初始字符串码值。 | `string` | `''` |
| `length` | 输入格数量（大于 `0` 的整数）。 | `number` | `6` |
| `type` | 允许输入的字符类型（`VerificationCodeType`）。 | `'digit' \| 'text' \| 'alphanumeric'` | `'digit'` |
| `formatter` | 字符格式化与过滤函数（`VerificationCodeFormatter`）；返回字符串替换当前格字符，返回 `false` 忽略本次字符。 | `(inputValue: string, index: number, value: string) => string \| boolean` | `-` |
| `masked` | 是否遮蔽已输入字符。 | `boolean` | `false` |
| `maskSymbol` | 开启 `masked` 时用于展示的遮蔽符（取首个字符）。 | `string` | `'•'` |
| `gutter` | 相邻输入格之间的间距（数字按 `px` 计算；设为 `0` 或 `'0px'` 时启用紧凑叠边模式）。 | `number \| string` | `-` |
| `align` | 输入格组在容器内的对齐方式（`VerificationCodeAlign`）。 | `'start' \| 'center' \| 'end'` | `'center'` |
| `size` | 输入格尺寸（可继承外层 `Form` 尺寸）。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 输入格外观变体（`VerificationCodeVariant`）。 | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `disabled` | 是否禁用（默认继承表单 `disabled` 状态）。 | `boolean` | `-` |
| `readOnly` | 是否只读（默认继承表单 `readOnly` 状态）。 | `boolean` | `-` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `ariaLabel` | 为验证码组提供无障碍名称（也可通过原生 `aria-label` 设置）；带名称时单格无障碍名称会自动包含位置（如 `1/6`）。 | `string` | `-` |
| `autoFocus` | 挂载后是否自动聚焦到首个待输入格。 | `boolean` | `false` |
| `allowPaste` | 是否允许在输入格内粘贴填充验证码。 | `boolean` | `true` |
| `pasteTransform` | 粘贴文本在按 `type` 过滤前的转换函数。 | `(text: string) => string` | `-` |
| `editMode` | 编辑模式：`'direct'` 直接原地编辑；`'click'` 与 `'dblclick'` 通过弹层编辑草稿并在确认后发布。取消编辑后，紧随其后的旧输入和粘贴事件也会被丢弃。 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | 弹层编辑模式下的受控弹层状态。 | `boolean` | `-` |
| `defaultOpen` | 弹层编辑模式下的非受控初始弹层状态。 | `boolean` | `false` |
| `popupContainer` | 弹层编辑面板的挂载位置；传 `false` 时就地挂载。 | `string \| HTMLElement \| false` | `-` |
| `openTriggerTarget` | 弹层编辑模式的触发区域。 | `'field' \| 'icon'` | `'field'` |
| `placeholder` | 弹层编辑触发器为空时的占位文本。 | `string` | `-` |
| `beforeCommit` | 弹层编辑提交守卫，接收 `{ value, previousValue }`、`done` 和 `{ signal, event }`（包含取消信号），可同步返回布尔值、返回 `Promise` 或调用 `done` 决定是否放行。 | `CommitGuard<string \| null>` | `-` |
| `clearable` | 是否在弹层编辑面板内显示清空动作按钮。 | `boolean` | `false` |
| `emptyValue` | 弹层编辑内执行清空动作时的目标值；未设置时回退至 `defaultValue`。 | `string \| null \| (() => string \| null)` | `-` |
| `emptyValues` | 为只读呈现（`readPretty`）、弹层摘要与表单配置的空值集合。 | `readonly unknown[]` | `[null, undefined, '']` |
| `readPretty` | 是否启用只读展示态（默认继承表单 `readPretty`）。 | `boolean` | `-` |
| `emptyText` | 只读展示态或弹层触发器在值为空时的占位文案。 | `string` | `'-'` |

### VerificationCode Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `separator` | `(index: number, character: string) => ReactNode` | 自定义相邻输入格之间的分隔内容，接收当前格索引（`0` 至 `length - 2`）和对应字符（`VerificationCodeSeparator`）。 |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | 只读展示态（`readPretty`）下的自定义渲染函数，接收原始码值与格式化后的展示文本。 |

### VerificationCode Events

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

### VerificationCode Methods

通过 `ref` 获取 `VerificationCodeInstance`（别名 `VerificationCodeExpose`）：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦指定输入格，`index` 从 `0` 起；省略时自动定位到第一个空格或最后一格（弹层编辑未打开时调用会先请求打开弹层）。 |
| `blur` | `() => void` | 使验证码组内当前聚焦的输入格失焦。 |
| `reset` | `() => void` | 在非只读、非禁用且未处于输入法合成状态时将验证码清空重置。 |

## Types

```ts
import {
  VerificationCode,
  type VerificationCodeAlign,
  type VerificationCodeEmits,
  type VerificationCodeExpose,
  type VerificationCodeFormatter,
  type VerificationCodeInstance,
  type VerificationCodeProps,
  type VerificationCodeSeparator,
  type VerificationCodeSlots,
  type VerificationCodeType,
  type VerificationCodeVariant,
} from '@cedar-design/ui-react'
```

```ts
export type VerificationCodeAlign = "start" | "center" | "end"
export type VerificationCodeVariant = InputProps["variant"]
export type VerificationCodeInstance = VerificationCodeExpose
export type VerificationCodeType = "digit" | "text" | "alphanumeric"
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-verification-code-cell-background-color` | `var(--c-field-variant-outline-background-color)` | `background`, `background-color` |
| `--c-verification-code-cell-border-color` | `var(--c-field-variant-outline-border-color)` | `border`, `border-color` |
| `--c-verification-code-cell-border-radius` | `var(--c-field-border-radius)` | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--c-verification-code-cell-border-width` | `var(--c-field-border-width)` | `border`, `border-bottom`, `margin-inline-start`, `margin-left`, `min-height`, `outline`, `padding-inline-start` |
| `--c-verification-code-cell-height` | `initial` | `height` |
| `--c-verification-code-cell-max-width` | `initial` | `flex` |
| `--c-verification-code-gutter` | `var(--c-sys-space-2)` | `gap` |
| `--c-verification-code-input-font-size` | `initial` | `font-size` |
| `--c-verification-code-input-text-color` | `var(--c-field-control-text-color)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-verification-code-cell-background-color: var(--c-field-variant-outline-background-color);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
