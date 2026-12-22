## API

从 `@cedar-design/ui-react/textarea` 导入 `Textarea`、`TextareaProps`、`TextareaInstance`、`TextareaHandle`、`TextareaAutoSize`、`TextareaMaxLength`、`TextareaVariant`、`WordLength` 和 `WordSlice`。样式入口为 `@cedar-design/ui-react/textarea/style`。

### Textarea Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控文本值。原生表单重置（`form.reset()`）会丢弃正在进行中的输入法组字内容。 | `string \| null` | `-` |
| `defaultValue` | 非受控模式下的初始文本值。 | `string` | `''` |
| `rows` | 原生多行行数，接收正整数或正整数字符串。 | `number \| string` | `-` |
| `autoSize` | 开启随内容自适应高度，可通过对象限定 `minRows` 与 `maxRows`。 | `boolean \| { minRows?: number; maxRows?: number }` | `false` |
| `resize` | 是否允许原生纵向拖拽调整文本域高度。 | `boolean` | `true` |
| `size` | 控件尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 装饰框外观变体。 | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `disabled` | 是否禁用文本域。输入法组字期间切换为禁用会丢弃未完成的组字文本，保留已接受的值。 | `boolean` | `false` |
| `readOnly` | 是否只读。输入法组字期间切换为只读会丢弃未完成的组字文本，保留已接受的值。 | `boolean` | `false` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `hint` | 是否启用浮动提示标签布局。 | `boolean` | `false` |
| `loading` | 是否显示加载状态指示器。 | `boolean` | `false` |
| `loadingMode` | 加载反馈样式模式。 | `'default' \| 'line'` | `'default'` |
| `placeholder` | 输入占位提示文本。 | `string` | `-` |
| `ariaLabel` | 输入区的无障碍名称快捷属性。 | `string` | `-` |
| `aria-label` | 原生无障碍名称属性，用于为输入区命名。 | `string` | `-` |
| `aria-describedby` | 原生无障碍描述关联 ID，会自动与表单字段描述和错误提示合并。 | `string` | `-` |
| `maxLength` | 最大字符长度限制；对象形式开启 `errorOnly` 时保留超出长度的输入文本并呈现错误态。 | `number \| { length: number; errorOnly?: boolean }` | `0` |
| `showWordLimit` | 是否显示字数统计。 | `boolean` | `false` |
| `wordLength` | 自定义字数计算函数。直输模式下，若该函数同步替换受控值、锁定（禁用/只读）或卸载文本域，本次编辑会被取消。 | `(value: string) => number` | `-` |
| `wordSlice` | 自定义超出长度时的裁剪函数。直输模式下，若该函数同步替换受控值、锁定或卸载文本域，本次编辑会被取消。 | `(value: string, maxLength: number) => string` | `-` |
| `modelModifiers` | 文本模型修饰器配置（如提交时去除首尾空白）。 | `{ trim?: boolean }` | `{}` |
| `clearable` | 是否显示一键清空按钮。 | `boolean` | `false` |
| `emptyValue` | 清空操作写入的值或计算函数。直输模式下，若该函数同步替换值、锁定或卸载文本域，本次清空会被取消。 | `string \| null \| (() => string \| null)` | `-` |
| `emptyValues` | 视为空值的集合。 | `readonly unknown[]` | `[null, undefined, '']` |
| `editMode` | 编辑模式：`direct` 原位直接编辑；`click` 或 `dblclick` 打开弹层编辑，弹层内按 `Enter` 换行，按 `Ctrl+Enter` 或 `Command+Enter` 确认草稿。取消弹层编辑会丢弃排队的旧文本事件和未完成的输入法组字。 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | 延迟编辑模式下弹层的受控打开状态。 | `boolean` | `-` |
| `defaultOpen` | 延迟编辑模式下弹层的非受控初始打开状态。 | `boolean` | `false` |
| `popupContainer` | 延迟编辑弹层的挂载目标容器，传 `false` 时原位挂载。 | `string \| HTMLElement \| false` | `-` |
| `beforeCommit` | 提交守卫，接收 `value`、`previousValue`、`done` 与取消信号 `signal`，可同步返回布尔值、返回 Promise 或调用 `done` 决定是否放行。 | `(payload: { value: string \| null; previousValue: string \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal }) => void \| boolean \| Promise<void \| boolean>` | `-` |
| `readPretty` | 是否切换为纯阅读展示态。 | `boolean` | `false` |
| `emptyText` | 阅读态或延迟编辑触发器在值为空时展示的文本。 | `string` | `'-'` |
| `instanceRef` | 获取命令式控制句柄 `TextareaHandle`（含 `textareaRef` 及聚焦、全选、失焦方法）。 | `Ref<TextareaHandle>` | `-` |

### Textarea Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `prefix` | `ReactNode` | 文本域装饰框内的前缀节点。 |
| `suffix` | `ReactNode` | 文本域装饰框内的后缀节点。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮渲染函数，`scope` 提供 `{ clear, buttonProps }`。 |
| `renderRead` | `(value: string \| null, text: string) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### Textarea Events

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

### Textarea Methods

`ref`（类型 `TextareaInstance`，即 `HTMLTextAreaElement`）直接指向已挂载的原生 `<textarea>` 元素。通过 `instanceRef` 获取的 `TextareaHandle` 除只读属性 `textareaRef: HTMLTextAreaElement | null` 外，还提供以下实例方法（延迟编辑未展开时调用 `focus` 或 `select` 会请求打开弹层并在挂载后执行）：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | 聚焦内部原生 `<textarea>` 元素。 |
| `select` | `() => void` | 选中文本域内的全部文本。 |
| `blur` | `() => void` | 使内部原生 `<textarea>` 失去焦点。 |

## Types

```ts
import {
  Textarea,
  type TextareaAutoSize,
  type TextareaEmits,
  type TextareaExpose,
  type TextareaHandle,
  type TextareaInstance,
  type TextareaMaxLength,
  type TextareaProps,
  type TextareaSlots,
  type TextareaVariant,
  type WordLength,
  type WordSlice,
} from '@cedar-design/ui-react'
```

```ts
export type TextareaAutoSize = TextareaAutoSizeOptions
export type TextareaMaxLength = InputMaxLength
export type TextareaVariant = InputVariant
export type TextareaInstance = HTMLTextAreaElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-textarea-caret-color` | `var(--c-field-caret-color)` | `caret-color` |
| `--c-textarea-counter-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-textarea-counter-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-textarea-counter-margin-top` | `var(--c-sys-space-2)` | `margin-block-start` |
| `--c-textarea-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-textarea-height` | `auto` | `height` |
| `--c-textarea-line-height` | `var(--c-line-height)` | `line-height` |
| `--c-textarea-min-height` | `var(--c-sys-control-height-xl)` | `min-height` |
| `--c-textarea-padding-horizontal` | `var(--c-sys-space-3)` | `padding`, `padding-inline-end` |
| `--c-textarea-padding-vertical` | `var(--c-sys-space-1)` | `padding` |
| `--c-textarea-placeholder-color` | `var(--c-sys-color-content-secondary)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-textarea-caret-color: var(--c-field-caret-color);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
