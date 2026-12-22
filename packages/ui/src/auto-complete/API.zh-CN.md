## API

从 `@cedar-design/ui-react/auto-complete` 导入 `AutoComplete`、`AutoCompleteProps` 和 `AutoCompleteInstance`。样式入口为 `@cedar-design/ui-react/auto-complete/style`。

原生表单重置在直接编辑模式下会恢复非受控初始值（受控模式保留受控值），关闭候选并替换旧的远程查询，且不会触发搜索或值变更回调。

原生 `fieldset` 禁用字段组时会关闭直输候选（包括挂载在字段组外的候选），同时在直输和弹层编辑中取消排队中的搜索并中止尚未完成的候选请求；重新启用后可按方向键重新打开候选列表，首个 `legend` 内的字段遵循原生例外仍可操作。字段组禁用期间调用 `refresh()` 不会发出请求。

### AutoComplete Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控输入值。 | `string \| null` | - |
| `defaultValue` | 非受控初始输入值。 | `string` | `""` |
| `options` | 本地候选数组，或接收查询词与 `signal` 的异步候选加载函数。 | `readonly AutoCompleteEntry[] \| ((query: string, context: { signal: AbortSignal }) => AutoCompleteEntry[] \| Promise<AutoCompleteEntry[]>)` | - |
| `fieldNames` | 映射候选项中的 `value`、`label`、`disabled`、`render` 等字段名。 | `AutoCompleteFieldNames` | - |
| `filterOption` | 自定义候选匹配规则，传 `false` 关闭本地过滤。默认本地数组开启过滤，加载函数关闭本地二次过滤。 | `boolean \| ((query: string, raw: AutoCompleteOptionData) => boolean)` | - |
| `searchFields` | 内置本地匹配检查的候选字段列表。 | `readonly ('label' \| 'value')[]` | `['label']` |
| `caseSensitive` | 内置本地过滤是否区分大小写；自定义 `filterOption` 函数优先。 | `boolean` | `false` |
| `searchDelay` | 搜索触发的防抖延时（毫秒）。 | `number` | `250` |
| `shouldOpen` | 根据当前文本判断候选面板是否允许展开。直接编辑模式下，按 `Escape`、`Tab` 或移开焦点会关闭候选，已关闭的候选不会被随后到达的按键或点击选中；按方向键可重新打开候选列表。 | `(text: string) => boolean` | `(text) => text.length > 0` |
| `editMode` | 编辑模式；未指定时继承 `FormItem` / `Form`，默认 `'direct'`。设为 `'click'` 或 `'dblclick'` 启用延迟弹层编辑。 | `'direct' \| 'click' \| 'dblclick'` | - |
| `open` | 受控展开状态（直接模式下控制候选菜单，延迟编辑模式下控制弹层编辑器）。 | `boolean` | - |
| `defaultOpen` | 非受控初始展开状态。 | `boolean` | `false` |
| `openTriggerTarget` | 打开面板的点击触发区域。 | `'field' \| 'icon'` | `'field'` |
| `needConfirm` | 延迟编辑模式下，是否要求显式确认才提交候选。关闭编辑器时，来自该次编辑会话的后续输入、清空和候选选择事件都会被丢弃；关闭后重新打开远程编辑器会恢复初始查询，上一个草稿的请求结果不会覆盖重开后的候选。 | `boolean` | - |
| `beforeCommit` | 延迟编辑提交前的守卫，可返回布尔值、`Promise` 或调用 `done`，并可通过 `context.signal` 处理取消。 | `FormBeforeFieldCommit<string \| null>` | - |
| `popupContainer` | 浮层或延迟编辑器的挂载目标；传 `false` 时原地渲染。 | `string \| HTMLElement \| (() => HTMLElement \| null \| undefined) \| false` | - |
| `triggerProps` | 直排候选浮层的 `Trigger` 透传配置（可用 `AutoCompleteTriggerOptions` 约束类型）。 | `TriggerProps` | - |
| `virtualListProps` | 候选下拉列表的虚拟滚动配置。 | `VirtualListProps` | - |
| `size` | 控件尺寸；未设置时依次继承 `InputGroup`、`FormItem`、`ConfigProvider`，默认 `'md'`。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `variant` | 字段外观变体；未设置时继承 `InputGroup`，默认 `'outline'`。 | `'filled' \| 'outline' \| 'standard'` | - |
| `disabled` | 是否禁用；未设置时继承分组或表单状态。 | `boolean` | - |
| `readOnly` | 是否只读；未设置时继承分组或表单状态。 | `boolean` | - |
| `readPretty` | 是否启用纯阅读态展示；未设置时继承表单状态。 | `boolean` | - |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `placeholder` | 输入框占位提示文本。 | `string` | - |
| `clearable` | 是否在可编辑且非空时显示清空按钮。 | `boolean` | - |
| `emptyValue` | 清空操作产出的覆盖值。 | `string \| null \| (() => string \| null)` | - |
| `emptyValues` | 判定为空值的列表，整体覆盖从表单继承的空值规则。 | `readonly unknown[]` | - |
| `emptyText` | 阅读态下空值的占位文案。 | `string` | `'-'` |
| `loading` | 是否显示等待状态；远程候选加载期间也会自动进入忙碌反馈。 | `boolean` | `false` |
| `loadingMode` | 加载指示样式，支持行内指示器或底部进度线。 | `'default' \| 'line'` | `'default'` |
| `hint` | 是否启用浮动占位提示。 | `boolean` | - |
| `maxLength` | 最大字符长度限制；选中候选时同样按此规则与分词函数规范化文本。 | `number \| { length: number; errorOnly?: boolean }` | - |
| `showWordLimit` | 是否显示字数统计。 | `boolean` | - |
| `wordLength` | 自定义字符计数函数。 | `(value: string) => number` | - |
| `wordSlice` | 配合 `wordLength` 使用的自定义截断函数。 | `(value: string, maxLength: number) => string` | - |
| `enterKeyHint` | 软键盘回车键提示。 | `HTMLAttributes<HTMLInputElement>['enterKeyHint']` | - |
| `ariaLabel` | 字段可访问名称。 | `string` | - |

### AutoComplete Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderOption` | `(option: AutoCompleteOptionInfo) => ReactNode` | 自定义单个候选项的渲染内容。 |
| `renderEmpty` | `() => ReactNode` | 无匹配候选时的自定义空态内容。 |
| `footer` | `ReactNode` | 候选下拉列表底部自定义内容。 |
| `prefix` | `ReactNode` | 输入框前缀节点。 |
| `suffix` | `ReactNode` | 输入框后缀节点。 |
| `loadingIcon` | `ReactNode` | 自定义行内加载指示图标。 |
| `renderClearIcon` | `(scope: ClearIconScope) => ReactNode` | 自定义清空按钮渲染函数。 |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | 自定义阅读态（`readPretty`）展示内容，接收当前值与格式化后的空值回退文本。 |

### AutoComplete Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | 输入或选择导致建议模型值更新时触发；延迟编辑模式下在确认提交后触发。 |
| `onInput` | `(value: string, event: Event) => void` | 原生文本输入变化时触发。 |
| `onChange` | `(value: string \| null, event: Event) => void` | 组件值变更时连同底层事件一起触发。 |
| `onCommit` | `(value: string \| null, event: Event) => void` | 值完成提交（如失焦、`Enter`、选中候选、清空或延迟草稿确认）时触发。 |
| `onSearch` | `(query: string, event: Event) => void` | 搜索查询触发时调用。 |
| `onSelect` | `(value: string, option: AutoCompleteOptionInfo, event: Event) => void` | 选中某个候选项时触发，接收规范化后的值、候选详情和触发事件。 |
| `onClear` | `(event: MouseEvent<HTMLElement>) => void` | 点击清空按钮时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 候选面板或延迟编辑器展开状态变化时触发。 |
| `onLoadError` | `(error: unknown) => void` | 异步候选加载函数抛出错误或被拒绝时触发。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | 在字段处理按键前接收事件。若回调替换了相同值下的高亮候选，`Enter` 会使用更新后的候选记录；若高亮候选消失，再按一次 `Enter` 可选择新的高亮项。输入法组词期间，`Enter` 保留原生的组词确认行为。 |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | 输入框获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | 输入框失去焦点时触发。 |
| `onDropdownScroll` | `(event: Event) => void` | 候选下拉列表滚动时触发。 |
| `onDropdownReachBottom` | `(event: Event) => void` | 候选下拉列表滚动触底时触发。 |

### AutoComplete Methods

通过 `ref`（类型 `AutoCompleteInstance`）调用以下方法。切换 `editMode` 后，先前保留的方法引用会继续作用于当前控件。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 使当前输入控件获得焦点。 |
| `blur` | `() => void` | 使当前输入控件失去焦点。 |
| `refresh` | `() => Promise<void>` | 立即按最新查询重新加载远程候选并替换排队中的搜索，在 `onSearch` 回调中调用同样有效；字段处于禁用的 `fieldset` 内时不会发起请求。 |

## Types

```ts
import {
  AutoComplete,
  type AutoCompleteEmits,
  type AutoCompleteEntry,
  type AutoCompleteExpose,
  type AutoCompleteFieldNames,
  type AutoCompleteFilterOption,
  type AutoCompleteGroup,
  type AutoCompleteInstance,
  type AutoCompleteOption,
  type AutoCompleteOptionData,
  type AutoCompleteOptionInfo,
  type AutoCompleteProps,
  type AutoCompleteSlots,
  type AutoCompleteTriggerOptions,
} from '@cedar-design/ui-react'
```

```ts
export type AutoCompleteOption = string | number | AutoCompleteOptionData
export type AutoCompleteEntry = AutoCompleteOption | AutoCompleteGroup
export type AutoCompleteFilterOption = boolean | ((query: string, raw: AutoCompleteOptionData) => boolean)
export type AutoCompleteFieldNames = SelectFieldNames
export type AutoCompleteTriggerOptions = SelectTriggerOptions
```

## 函数属性加载候选

可直接向 `options` 传入 `(query, { signal }) => ...` 加载函数，无需额外封装异步数据 Hook。`options` 同时继续支持静态数组，显式传入数组（包括 `[]`）时按本地数据源处理。组件内部管理 `loading` 状态、过期结果隔离与 `AbortSignal` 请求取消；加载异常通过 `onLoadError` 回调通知，可通过实例 `ref` 上的 `refresh()` 重试。业务加载函数也可只接收 `query` 并忽略第二个上下文参数。

`AutoComplete` 的文本输入始终可搜索；`filterOption` 仅控制本地候选匹配，不负责发起远程请求。传入 `options` 加载函数时默认关闭本地二次过滤；传入静态数组时默认启用本地匹配，业务通常无需手动配置 `filterOption`。`caseSensitive` 仅控制内置本地过滤是否区分大小写（默认 `false` 时输入 `ap` 可匹配 `Apple`，设为 `true` 时不匹配），不强制要求从候选中取值，也不校验输入文本；自定义 `filterOption` 函数优先，`filterOption={false}` 关闭本地过滤后 `caseSensitive` 不再生效。

```tsx
<AutoComplete value={text} onValueChange={setText} options={loadSuggestions} />
```

`emptyValue` 可显式设为 `null`（或 `() => null`），点击清空时原样产出 `null`；省略时保持默认的空字符串行为。界面会将 `null` 显示为空白文本，但不会把普通键入产生的空字符串 `""` 自动转为 `null`。在需要确认的延迟弹层编辑（`needConfirm`）中，清空会先更新草稿并在确认后提交；无需确认时清空直接提交。

实例 `ref`（`AutoCompleteInstance`）上的 `focus()` 与 `blur()` 在挂载后即可调用。`focus()` 会打开处于可编辑状态的延迟编辑器并在就绪后聚焦输入框；`disabled`、`readOnly` 或 `readPretty` 状态下不会因此打开弹层。`blur()` 仅使当前活动输入控件失焦，不会重新打开编辑器。保存的实例方法引用不会绑定已销毁的旧编辑器；关闭弹层、切换 `editMode`、进入禁用态或卸载组件都会取消排队中的聚焦调用。

`refresh()` 可在延迟编辑器尚未打开时重试组件自有的异步 `options` 数据源，复用相同的 `AbortSignal`、`loading` 与 `onLoadError` 协议且不会自动打开编辑器；静态数组数据源调用 `refresh()` 不会产生额外请求。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-auto-complete-option-background-color-default` | `var(--c-select-popup-option-background-color)` | `background-color` |
| `--c-auto-complete-option-background-color-disabled` | `var(--c-select-popup-option-background-color-disabled)` | `background-color` |
| `--c-auto-complete-option-background-color-hover` | `var(--c-select-popup-option-background-color-hover)` | `background-color` |
| `--c-auto-complete-option-background-color-selected` | `var(--c-select-popup-option-background-color-selected)` | `background-color` |
| `--c-auto-complete-option-font-weight-selected` | `var(--c-select-popup-option-font-weight-selected)` | `font-weight` |
| `--c-auto-complete-option-height` | `var(--c-select-popup-option-height)` | `line-height` |
| `--c-auto-complete-option-padding-horizontal` | `var(--c-select-popup-option-padding-horizontal)` | `padding-inline` |
| `--c-auto-complete-option-text-color-default` | `var(--c-select-popup-option-text-color)` | `color` |
| `--c-auto-complete-option-text-color-disabled` | `var(--c-select-popup-option-text-color-disabled)` | `color` |
| `--c-auto-complete-option-text-color-hover` | `var(--c-select-popup-option-text-color-hover)` | `color` |
| `--c-auto-complete-option-text-color-selected` | `var(--c-select-popup-option-text-color-selected)` | `color` |
| `--c-auto-complete-popup-background-color` | `var(--c-select-popup-background-color)` | `background-color` |
| `--c-auto-complete-popup-border-color` | `var(--c-select-popup-border-color)` | `border` |
| `--c-auto-complete-popup-border-radius` | `var(--c-select-popup-border-radius)` | `border-radius` |
| `--c-auto-complete-popup-box-shadow` | `var(--c-select-popup-box-shadow)` | `box-shadow` |
| `--c-auto-complete-popup-font-size` | `var(--c-select-popup-font-size)` | `font-size` |
| `--c-auto-complete-popup-max-height` | `var(--c-select-popup-max-height)` | `max-height` |
| `--c-auto-complete-popup-padding-vertical` | `var(--c-select-popup-padding-vertical)` | `padding-block` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-auto-complete-option-padding-horizontal: var(--c-select-popup-option-padding-horizontal);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
