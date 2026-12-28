## API

从 `@cedar-design/ui-react/input-tag` 导入 `InputTag`、`InputTagProps` 和 `InputTagInstance`。样式入口为 `@cedar-design/ui-react/input-tag/style`。

### InputTag Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控标签值，支持字符串、数字或 `InputTagData` 标签对象；多选模式下使用数组。 | `InputTagValue`（`InputTagItem \| InputTagItem[] \| null`） | - |
| `defaultValue` | 非受控初始值（`multiple={true}` 默认 `[]`，单选默认 `null`）。 | `InputTagValue` | - |
| `multiple` | 是否使用多标签数组模型。 | `boolean` | `true` |
| `inputValue` | 受控独立管理当前的输入或搜索词文本。 | `string` | - |
| `defaultInputValue` | 非受控初始输入文本。 | `string` | `""` |
| `retainInputValue` | 控制创建标签后或输入框失焦时是否保留当前输入文本。 | `boolean \| { create?: boolean; blur?: boolean }` | `false` |
| `uniqueValue` | 是否禁止添加重复的标签值。 | `boolean` | `false` |
| `maxTagCount` | 最多直接展示的可见标签数（非负整数）；仅折叠界面显示而不限制实际数据，`0` 表示不折叠。 | `number` | `0` |
| `tagNowrap` | 已选标签是否强制单行不换行展示。 | `boolean` | `false` |
| `clearable` | 是否显示清空按钮。 | `boolean` | `false` |
| `emptyValue` | 清空后产出的值，支持由函数计算；若清空回调或工厂同步替换选值、锁定或移除字段，本次待执行的清空会取消。 | `InputTagValue \| (() => InputTagValue)` | - |
| `emptyValues` | 判定为空值的集合。 | `readonly unknown[]` | - |
| `options` | 本地候选选项数组，或接收查询词和 `AbortSignal` 的异步加载函数。禁用外层原生 `fieldset` 时，会取消排队中和进行中的搜索，且已失效的旧候选无法再被选中。 | `readonly InputTagOption[] \| InputTagOptionsLoader` | - |
| `minSearchLength` | 触发候选搜索所需的最小字符数（非负整数）。 | `number` | `1` |
| `searchDelay` | 触发候选搜索的防抖延迟毫秒数（有限非负数）。 | `number` | `250` |
| `autoCommitSingle` | 当搜索结果仅剩唯一一项可用候选时是否自动提交选中。快速连按方向键会基于最新高亮项移动并跳过禁用项；候选面板关闭后，随后到达的 `Enter` 或点击不会选中已关闭的旧候选。 | `boolean` | `false` |
| `fieldNames` | 映射选项记录中的 `value`、`label`、`closable`、`disabled`、`tagProps` 字段名。 | `InputTagFieldNames` | - |
| `cachedOptions` | 用于反查已选标签元数据的外部选项缓存表。 | `ReadonlyMap<string \| number, InputTagData>` | - |
| `fallbackOption` | 当前选项与缓存中均不存在某个已选值时，用于构造回退 `InputTagData` 的函数。 | `(value: string \| number) => InputTagData \| null \| undefined` | - |
| `formatLabel` | 将 `InputTagData` 格式化为标签纯文本名称。 | `(data: InputTagData) => string` | - |
| `editMode` | 编辑模式；`'direct'` 直接原地编辑，`'click'` 与 `'dblclick'` 在弹层中编辑草稿并在确认后发布。候选列表在键盘导航时会自动滚动，候选展开期间也可直接确认已选标签；连续关闭多个标签时按各自点击的位置准确移除。取消弹层编辑后，已排队的输入、粘贴、按键以及选择、移除和清空操作都会被丢弃。 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | 延迟编辑弹层的受控打开状态。 | `boolean` | - |
| `defaultOpen` | 延迟编辑弹层的非受控初始打开状态。 | `boolean` | `false` |
| `popupContainer` | 延迟编辑弹层的挂载容器；传 `false` 原地渲染。 | `PopupContainer` | - |
| `beforeCommit` | 提交守卫，接收 `{ value, previousValue }`、`done` 和带 `signal` 的上下文，可同步返回、返回 `Promise` 或调用 `done` 决定是否放行。 | `CommitGuard<InputTagValue>` | - |
| `readPretty` | 是否启用只读阅读态展示。 | `boolean` | - |
| `emptyText` | 阅读态下空值的回退展示文案。 | `string` | - |
| `size` | 字段尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `variant` | 字段外观变体。 | `'filled' \| 'outline' \| 'standard'` | - |
| `hint` | 是否启用浮动占位提示；默认关闭，存在外置表单标签时不启用。 | `boolean` | `false` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | 是否显示加载等待状态。 | `boolean` | `false` |
| `loadingMode` | 加载指示器模式。 | `'default' \| 'line'` | `'default'` |
| `placeholder` | 输入框占位文本。 | `string` | - |
| `disabled` | 是否禁用字段；未设置时继承分组或表单状态。 | `boolean` | - |
| `readOnly` | 是否将字段设为只读；未设置时继承分组或表单状态。 | `boolean` | - |

### InputTag Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderLabel` | `(data: InputTagData) => ReactNode` | 自定义单个已选标签内部的展示内容。 |
| `prefix` | `ReactNode` | 字段前侧装饰节点。 |
| `suffix` | `ReactNode` | 字段后侧装饰节点。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空图标按钮渲染函数。 |
| `renderRead` | `(scope: { value: InputTagValue; text: string }) => ReactNode` | 自定义阅读态（`readPretty`）展示内容。 |

### InputTag Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: InputTagValue) => void` | 已提交的标签模型更新时触发。 |
| `onChange` | `(value: InputTagValue, event: Event) => void` | 标签模型更新时连同触发源原生事件一起通知。 |
| `onInputValueChange` | `(text: string, event: Event) => void` | 搜索或键入文本变化时触发。 |
| `onPressEnter` | `(text: string, event: KeyboardEvent) => void` | 按下 `Enter` 确认当前输入时触发。 |
| `onRemove` | `(value: string \| number \| undefined, event: Event) => void` | 删除某个已选标签时触发，接收被移除项的值与原生事件。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | 按键按下时触发。若在按键回调或确认回调中更新了候选列表，本次按键会使用最新候选记录；若原高亮项被移除，再按一次 `Enter` 可从当前候选中选择。 |
| `onClear` | `(event: Event) => void` | 点击清空按钮时触发。 |
| `onSearch` | `(query: string) => void` | 发起候选搜索查询时触发。 |
| `onLoadError` | `(error: unknown) => void` | 异步 `options` 加载函数抛出错误或被拒绝时触发。 |
| `onSelect` | `(value: string \| number, option: InputTagCandidate) => void` | 从候选列表中选中某项后触发，接收选中值与候选记录。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层打开状态请求变化时触发。 |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | 输入框获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | 输入框失去焦点时触发。 |

### InputTag Methods

通过 `ref`（类型 `InputTagInstance`，同时暴露只读 `inputRef: HTMLInputElement | undefined`）调用以下方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦输入框；在延迟编辑模式下收起时调用可请求打开编辑器。 |
| `blur` | `() => void` | 使当前输入框失去焦点。 |

## Types

```ts
import {
  InputTag,
  type InputTagCandidate,
  type InputTagData,
  type InputTagEmits,
  type InputTagExpose,
  type InputTagFieldNames,
  type InputTagInstance,
  type InputTagItem,
  type InputTagOption,
  type InputTagOptionGroup,
  type InputTagOptionsLoader,
  type InputTagProps,
  type InputTagSlots,
  type InputTagValue,
} from '@cedar-design/ui-react'
```

```ts
export type InputTagItem = TagValue | InputTagData
export type InputTagValue = InputTagItem | InputTagItem[] | null
export type InputTagOption = InputTagItem | InputTagOptionGroup
```

## InputTag 外壳与内容职责

`InputTag` 的 `outline`、`filled`、`standard` 字段外壳外观复用 `FieldDecorator` 的公共变量（`--c-field-variant-{variant}-background`、`--c-field-border-radius`、`--c-field-placeholder-text-color`、`--c-field-clear-icon-color`、`--c-field-clear-icon-size`）；其中 `filled` 变体在默认、悬停和聚焦态下分别消费 `fill-1`、`fill-2`、`fill-3`，校验提示由外层 `Form` / `FormItem` 负责展示。

组件内部的内容密度、默认标签底色和禁用态文本颜色由 `--c-input-tag-*` 变量控制，禁用态样式优先于聚焦态样式。支持 `xs`、`sm`、`md`、`lg`、`xl` 五档 `size`；其中 `xl` 的标签高度为 `32px`、输入字号为 `16px`、垂直内边距为 `4px`。尺寸调整优先使用 `size` 属性，标签内容排版则通过 `--c-input-tag-*` 变量定制。

默认文字、禁用文字、标签底色与聚焦底色分别绑定系统语义色令牌。字段禁用态不会覆盖单个标签在 `tagProps` 中显式指定的 `color` 或 `status`，自定义标签颜色时请自行保证前景文字对比度。字段级 `disabled` 与 `readOnly` 优先于单个标签的 `tagProps.closable` / `tagProps.checkable`；处于 `loading` 状态或显式设为 `closable: false` 的标签无法通过 `Backspace` 键移除。

### 编辑与确认

通过 `editMode` 配置编辑交互方式，按「字段属性 > `FormItem` > `Form`」顺序继承，未指定时默认为 `'direct'`，支持 `'direct' | 'click' | 'dblclick'`。非 `'direct'` 模式通过点击或双击字段值区域（也可按 `Enter` / `F2`）在字段附近打开编辑浮层并维护独立草稿；只有确认后才会触发 `onValueChange` 与 `onChange`，取消（或按 `Escape`）、表单重置或切换为 `readPretty` 时都会丢弃未提交草稿。

`beforeCommit(payload, done, context)` 可在延迟编辑弹层提交前进行同步或异步拦截；若位于 `FormItem` 内，表单项会先校验候选值，校验未通过时保持编辑浮层打开。`open`、`defaultOpen` 与 `onOpenChange` 控制编辑弹层的展开状态，`renderRead={({ value, text }) => ...}` 用于自定义阅读态内容。

`readPretty` 是与 `readOnly`、`disabled` 同级的独立布尔属性，同样按「字段 > `FormItem` > `Form`」顺序继承（显式传入 `false` 可覆盖上层设置，默认 `false`）；启用纯阅读态时仅渲染静态展示节点，不挂载输入编辑器。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-input-tag-default-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-input-tag-text-color-disabled` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-input-tag-padding-horizontal` | `4px` | `padding-inline-end`, `padding-inline-start` |
| `--c-input-tag-size-lg-font-size` | `14px` | `font-size` |
| `--c-input-tag-size-lg-padding-vertical` | `2px` | `padding-bottom`, `padding-top` |
| `--c-input-tag-size-lg-tag-height` | `28px` | `line-height`, `max-height`, `min-height` |
| `--c-input-tag-size-md-font-size` | `14px` | `font-size` |
| `--c-input-tag-size-md-padding-vertical` | `2px` | `padding-bottom`, `padding-top` |
| `--c-input-tag-size-md-tag-height` | `24px` | `line-height`, `max-height`, `min-height` |
| `--c-input-tag-size-sm-font-size` | `14px` | `font-size` |
| `--c-input-tag-size-sm-padding-vertical` | `2px` | `padding-bottom`, `padding-top` |
| `--c-input-tag-size-sm-tag-height` | `20px` | `line-height`, `max-height`, `min-height` |
| `--c-input-tag-size-xl-font-size` | `16px` | `font-size` |
| `--c-input-tag-size-xl-padding-vertical` | `4px` | `padding-bottom`, `padding-top` |
| `--c-input-tag-size-xl-tag-height` | `32px` | `line-height`, `max-height`, `min-height` |
| `--c-input-tag-size-xs-font-size` | `12px` | `font-size` |
| `--c-input-tag-size-xs-padding-vertical` | `0px` | `padding-bottom`, `padding-top` |
| `--c-input-tag-size-xs-tag-height` | `20px` | `line-height`, `max-height`, `min-height` |
| `--c-input-tag-tag-background-color` | `var(--c-sys-color-surface-default)` | `background-color` |
| `--c-input-tag-tag-background-color-disabled` | `var(--c-sys-color-state-hover)` | `background-color` |
| `--c-input-tag-tag-background-color-focus` | `var(--c-sys-color-state-hover)` | 组件样式 |
| `--c-input-tag-tag-border-color` | `var(--c-sys-color-fill-default)` | `border-color` |
| `--c-input-tag-tag-border-color-disabled` | `var(--c-sys-color-fill-default)` | `border-color` |
| `--c-input-tag-tag-border-color-focus` | `var(--c-sys-color-state-hover)` | 组件样式 |
| `--c-input-tag-tag-font-size` | `12px` | `font-size` |
| `--c-input-tag-tag-margin-right` | `4px` | `margin-inline-end` |
| `--c-input-tag-tag-margin-vertical` | `2px` | `margin-bottom`, `margin-top`, `max-height` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-input-tag-default-text-color: var(--c-sys-color-content-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
