## API

从 `@cedar-design/ui-react/mention` 导入 `Mention`、`MentionProps` 和 `MentionInstance`。样式入口为 `@cedar-design/ui-react/mention/style`。

原生 `fieldset` 禁用字段组时会关闭直输和弹层候选，并取消排队中或正在执行的候选请求；直输模式下保留已输入的文字，禁用期间调用 `refresh()` 不会发出请求，首个 `legend` 内的字段遵循原生例外仍可操作。

### Mention Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控管理完整的提及文本字符串或清空值。 | `string \| null` | - |
| `defaultValue` | 非受控初始提及文本。 | `string` | `""` |
| `type` | 底层编辑控件形态（单行输入框或多行文本域）。 | `'input' \| 'textarea'` | `'input'` |
| `prefix` | 触发提及查询的一个或多个前缀字符。 | `string \| string[]` | `'@'` |
| `split` | 普通文本模式下提及词前后的分隔字符。 | `string` | `' '` |
| `atomic` | 是否以原子实体标记插入、高亮和整体编辑删除提及项。 | `boolean` | `false` |
| `fallbackOption` | 原子提及模式下当选项列表中缺失对应标签时，按原始标识 ID 提供回退显示名称。 | `(value: MentionTokenValue) => { label?: string } \| null \| undefined` | - |
| `options` | 本地候选数组，或接收查询词和 `AbortSignal` 的异步加载函数。 | `MentionOptions`（`readonly SelectOption[] \| OptionsLoader<SelectOption>`） | - |
| `searchDelay` | 搜索查询与异步加载的防抖延时（有限非负毫秒数）。 | `number` | `0` |
| `minSearchLength` | 触发提及候选查询所需的最小查询字符数（非负整数）。 | `number` | `0` |
| `autoCommitSingle` | 当搜索结果只有一个可用候选项且光标仍停留在当前查询位置时，是否自动将其插入文本。 | `boolean` | `false` |
| `editMode` | 编辑模式；弹层编辑器内的候选列表显示在输入框下方，支持在候选展开时直接确认草稿。取消弹层编辑后，已排队的文本操作不会触发搜索或改写草稿，紧随其后的按键或点击也不会选中旧候选。 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | 延迟编辑弹层的受控打开状态。 | `boolean` | - |
| `defaultOpen` | 延迟编辑弹层的非受控初始打开状态。 | `boolean` | `false` |
| `openTriggerTarget` | 延迟编辑触发点击区域。 | `'field' \| 'icon'` | `'field'` |
| `popupContainer` | 候选浮层或延迟编辑器的挂载目标；传 `false` 原地渲染。 | `PopupContainer` | - |
| `beforeCommit` | 延迟编辑提交前的守卫，可返回布尔值、`Promise` 或调用 `done`，并可通过 `context.signal` 取消工作。 | `CommitGuard<string \| null>` | - |
| `readPretty` | 是否开启只读阅读态展示。 | `boolean` | - |
| `emptyText` | 阅读态下空值的回退占位文案。 | `string` | - |
| `emptyValues` | 判定为空值的列表。 | `readonly unknown[]` | - |
| `clearable` | 是否显示清空按钮。 | `boolean` | `false` |
| `emptyValue` | 清空时写入的目标值。 | `string \| null \| (() => string \| null)` | - |
| `disabled` | 是否禁用字段；未设置时继承表单状态。 | `boolean` | - |
| `size` | 字段尺寸；省略时继承 `InputGroup` 或表单尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 字段表面变体；省略时继承 `InputGroup`，默认回退到 `'outline'`。 | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | 是否将字段设为只读；未设置时继承表单状态。 | `boolean` | - |
| `loading` | 是否显示加载状态。 | `boolean` | `false` |
| `placeholder` | 输入占位提示文本。 | `string` | - |
| `aria-label` | 字段无障碍名称。 | `string` | - |

### Mention Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderOption` | `(info: OptionInfo) => ReactNode` | 自定义候选下拉列表中每一行的展示内容。 |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | 自定义阅读态（`readPretty`）展示内容。 |
| `leading` | `ReactNode` | 字段前侧自定义装饰节点。 |
| `suffix` | `ReactNode` | 字段后侧自定义装饰节点。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮渲染函数。 |

### Mention Events

按 `Escape` 关闭候选面板时会保留当前已编辑的文本，后续键盘或指针操作只能提交属于当前活动查询的候选项。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | 提及文本更新或清空时触发，接收最新字符串或空值。 |
| `onChange` | `(value: string \| null) => void` | 与 `onValueChange` 同步触发，接收更新后的字符串或清空值。 |
| `onSearch` | `(text: string, prefix: string) => void` | 光标处触发提及搜索时调用，接收查询词与匹配的前缀。 |
| `onSelect` | `(value: OptionInfo['value']) => void` | 选中并插入某个候选项后触发，接收该候选的值。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | 按键按下时触发。按 `Enter` 时若回调同步更新了候选列表，会读取原高亮候选项的最新记录；若原候选项被移除或更新后将选中另一项，需再按一次 `Enter` 才会从更新后的列表中选择。输入法组词期间，`Enter` 保留原生的组词确认行为。 |
| `onLoadError` | `(error: unknown) => void` | 异步 `options` 加载失败时触发；若 `onLoadError` 自身抛错或返回被拒绝的 `Promise`，该异常会独立向宿主报告，不影响后续候选请求继续重试。 |
| `onClear` | `(event: Event) => void` | 点击清空按钮完成清除时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层打开状态请求变化时触发。 |
| `onFocus` | `(event: FocusEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | 输入控件获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | 输入控件失去焦点时触发。 |

### Mention Methods

通过 `ref`（类型 `MentionInstance` / `MentionExpose`）调用以下方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦当前提及输入控件。 |
| `blur` | `() => void` | 使当前提及输入控件失去焦点。 |
| `refresh` | `() => Promise<void>` | 重新发起最近一次查询的异步候选加载（在候选列表关闭后也可调用重试；处于禁用的 `fieldset` 内时跳过请求）。 |

## Types

```ts
import {
  Mention,
  type MentionEmits,
  type MentionExpose,
  type MentionInstance,
  type MentionOptions,
  type MentionProps,
  type MentionSlots,
  type MentionTokenValue,
} from '@cedar-design/ui-react'
```

```ts
export type MentionOptions = readonly SelectOption[] | OptionsLoader<SelectOption>
```

## CSS Variables

Mention 的字号、行高和内边距沿用 Input 或 Textarea，可通过对应输入组件的变量调整。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-mention-token-color` | `var(--c-sys-color-content-brand)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-mention-token-color: var(--c-sys-color-content-brand);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
