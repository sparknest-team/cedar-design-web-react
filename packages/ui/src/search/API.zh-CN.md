## API

从 `@cedar-design/ui-react/search` 导入 `Search`、`SearchProps`、`SearchField`、`SearchResult` 和 `SearchInstance`。样式入口为 `@cedar-design/ui-react/search/style`。

### Search Props

`Search` 继承 `Input` 的其余输入与延迟编辑属性（如 `maxLength`、`modelModifiers`、`open`、`defaultOpen`、`popupContainer`、`beforeCommit`、`emptyText`、`emptyValue`、`emptyValues`、`type`、`autoFocus`、`enterKeyHint` 等）。`SearchResult` 包含 `modelField`、`modelValue`、`model` 和 `recentSearches`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控查询文本 | `string \| null` | `-` |
| `defaultValue` | 非受控初始查询文本 | `string` | `''` |
| `fields` | 可搜索字段列表（每项含 `value`、`label` 及可选 `placeholder`）；非空时渲染前置字段选择器 | `readonly SearchField[]` | `[]` |
| `modelField` | 受控当前搜索字段键值 | `string` | `-` |
| `defaultField` | 非受控初始搜索字段键值（省略时默认取 `fields[0]?.value`） | `string` | `-` |
| `model` | 业务查询模型对象；切换字段后，新查询写入所选字段 | `Record<string, unknown>` | `-` |
| `recentSearches` | 搜索历史列表；搜索结果中的 `recentSearches` 会自动整理首尾空白、过滤空字符串并去重 | `readonly string[]` | `[]` |
| `maxSearchHistoryCount` | `SearchResult.recentSearches` 保留的历史条数上限 | `number` | `5` |
| `label` | 搜索框标签文本（`fields` 为空时显示前置标签，否则作为字段选择器的无障碍名称） | `string` | `-` |
| `placeholder` | 输入框占位文本（当前字段未单独定义 `placeholder` 时生效） | `string` | `-` |
| `searchButton` | 是否启用尾部主搜索按钮 | `boolean` | `false` |
| `searchIcon` | 搜索图标名称 | `string` | `'search'` |
| `buttonText` | 主搜索按钮文本及内部搜索图标按钮的无障碍标签 | `string` | `-` |
| `buttonProps` | 透传给搜索按钮或动作按钮的 `Button` 属性 | `ButtonProps` | `-` |
| `showAction` | 未开启 `searchButton` 时是否显示尾部文本动作按钮 | `boolean` | `false` |
| `actionType` | 尾部动作按钮行为类型：触发搜索或取消搜索 | `'search' \| 'cancel'` | `'cancel'` |
| `actionText` | 尾部动作按钮文案 | `string` | `-` |
| `selectStyle` | 前置字段选择器的内联样式 | `CSSProperties` | `-` |
| `shape` | 搜索框外框圆角形态 | `'default' \| 'rounded' \| 'pill'` | `'default'` |
| `background` | 外层容器背景色 | `string` | `-` |
| `inputBackground` | 输入区域背景色 | `string` | `-` |
| `variant` | 内部输入框外观变体 | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `size` | 搜索框尺寸 | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `clearable` | 是否显示清空按钮 | `boolean` | `false` |
| `loading` | 是否处于加载中；加载状态下阻止提交搜索 | `boolean` | `false` |
| `loadingMode` | 加载指示器呈现方式 | `'default' \| 'line'` | `'default'` |
| `disabled` | 是否禁用组件 | `boolean` | `undefined` |
| `readOnly` | 是否只读 | `boolean` | `undefined` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `editMode` | 编辑方式 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `readPretty` | 是否以阅读态渲染 | `boolean` | `undefined` |
| `ariaLabel` | 搜索输入框的可访问名称（省略时依次回退 `aria-label` 与 `label`） | `string` | `-` |

### Search Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `prefix` | `ReactNode` | 内部输入框前缀节点 |
| `suffix` | `ReactNode` | 内部输入框后缀附加节点 |
| `renderLabel` | `() => ReactNode` | `fields` 为空时自定义前置标签内容 |
| `renderAction` | `() => ReactNode` | 自定义尾部动作按钮（`showAction`）内容 |
| `renderButtonContent` | `() => ReactNode` | 自定义主搜索按钮（`searchButton`）内容 |
| `renderButtonIcon` | `() => ReactNode` | 自定义主搜索按钮（`searchButton`）图标 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义输入框清空图标渲染 |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | 自定义阅读态（`readPretty`）展示内容 |

### Search Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | 查询文本变化时触发，接收建议的新值 |
| `onModelFieldChange` | `(field: string) => void` | 切换搜索字段时触发；切换字段后当前查询清空且后续查询写入所选字段 |
| `onModelChange` | `(model: Record<string, unknown>) => void` | 配置 `model` 与 `fields` 时，随查询或字段切换输出更新后的业务模型副本 |
| `onInput` | `(value: string, event: Event) => void` | 监听输入框即时输入事件 |
| `onChange` | `(value: string \| null, event: Event) => void` | 监听提交变化（输入提交、切换字段、点选历史或取消搜索） |
| `onSearch` | `(result: SearchResult, event: Event) => void` | 在本次更新提交后调用，接收基于当前已接受值生成的 `SearchResult` 和原始事件。取消搜索、禁用、加载或卸载组件会丢弃尚未交付的搜索请求；关闭历史或切换搜索字段后，旧历史列表上的操作也会被丢弃 |
| `onCancel` | `(event: Event) => void` | 点击取消动作按钮时触发，同时清空输入并丢弃待交付的搜索请求 |
| `onClear` | `(event: Event) => void` | 点击输入框清空按钮时触发 |
| `onPressEnter` | `(event: React.KeyboardEvent<HTMLInputElement>) => void` | 按下回车键时触发；直排模式下未阻止默认行为时随即触发搜索 |
| `onFocus` | `(event: React.FocusEvent<HTMLInputElement>) => void` | 输入框聚焦时触发 |
| `onBlur` | `(event: React.FocusEvent<HTMLInputElement>) => void` | 输入框失焦时触发 |

### Search Methods

通过 `ref`（类型 `SearchInstance`）可调用以下方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦内部搜索输入框 |
| `blur` | `() => void` | 使内部搜索输入框失焦 |

## Types

```ts
import {
  Search,
  type SearchActionType,
  type SearchEditMode,
  type SearchEmits,
  type SearchExpose,
  type SearchField,
  type SearchInstance,
  type SearchProps,
  type SearchResolvedProps,
  type SearchResult,
  type SearchShape,
  type SearchSlots,
} from '@cedar-design/ui-react'
```

```ts
export type SearchInstance = SearchExpose
export type SearchActionType = "search"|"cancel"
export type SearchShape = ControlShape
export type SearchEditMode = NonNullable<InputProps["editMode"]>
```

## 受控模型协议

查询文本的取值优先级为：`value` > `model[当前字段]` > 非受控 `defaultValue`。当同时传入 `model` 且存在活动字段时，`model` 中缺失或为 `null` / `undefined` 的字段展示为空字符串 `""`；同时受控绑定多个模型属性时，请在父组件状态中保持它们同步一致。字段键值优先级为 `modelField` > `defaultField` > `fields[0]?.value`；组件内部逻辑不会强制覆盖外部受控值。

`model` **不会被原地修改**。每次逻辑更新都会通过 `onModelChange` 输出一份浅拷贝新对象：将 `fields` 中已声明的其他字段置为 `undefined`，保留未在 `fields` 中声明的其余业务属性并把当前查询写入活动字段。切换前置字段选择器时，依次触发一次 `onModelFieldChange(nextField)` → `onValueChange("")` → `onModelChange(nextModel)` → `onChange("", event)` 并聚焦输入框。父组件可拒绝受控更新提议；按下 `Enter`、点击搜索按钮或点选历史记录触发搜索时，组件都会等待当轮渲染提交后再读取实际生效的字段、关键词和 `model` 构造 `SearchResult` 传给 `onSearch`。

`recentSearches` 不会按当前键入文本过滤，也不会在组件内部持久化；`onSearch` 回调产出的 `SearchResult.recentSearches` 会自动对关键词去除首尾空白、剔除空项、去重并按 `maxSearchHistoryCount` 截取上限（空白关键词不会写入历史，非有限数或负数上限按 `0` 处理）。点击清空按钮不会自动提交搜索；点击尾部取消动作按钮（`showAction` 且 `actionType="cancel"`）会提议置空查询、取消待交付搜索请求，并触发 `onCancel` 与 `onChange("", event)`，同样不会提交搜索。

直接编辑（`editMode="direct"`）键入时先触发 `onInput`，再触发 `onValueChange`；失焦或确认提交且值实际发生变化时才触发 `onChange`。点击清空按钮依次触发 `onClear` → `onInput` → `onValueChange`（配置 `model` 与 `fields` 时同步触发一次 `onModelChange`）→ `onChange`，不自动触发 `onSearch`。`disabled`、`readOnly`、`readPretty` 与 `loading` 状态均会阻止搜索提交、取消、历史点选与字段切换操作；`disabled` 与 `readOnly` 支持从外层 `Form`、`FormItem` 或 `InputGroup` 继承，组件进入阻塞态或卸载时会自动丢弃尚未交付的搜索请求。

### 外观与编辑形态

独立使用时 `editMode` 默认为 `'direct'`，同时支持 `'click'` 与 `'dblclick'` 延迟弹层编辑以及 `readPretty` 纯阅读态。`shape` 默认为 `'default'`，外框圆角由 `--c-search-field-border-radius`（默认 `var(--c-sys-radius-md)`）控制。内部 `Input` 支持 `xs` 至 `xl` 五档 `size`，搜索栏外层间距与密度可通过 `--c-search-*` CSS 变量定制。

### Input 属性透传

传入 `Search` 的原生 `name`、`form`、`aria-*`、`data-*` 及输入限制属性会按当前活动编辑器归属透传给内部 `Input`，`autoComplete` 沿用 `Input` 默认的 `"off"` 策略。组件统一管理内部输入元素的 `id`、`name`、`tabIndex`、`aria-hidden` 与 `aria-busy` 状态，避免直接态与延迟编辑态的输入节点争用原生表单身份。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-search-action-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-search-action-font-size` | `16px` | `font-size` |
| `--c-search-action-spacing-inline-start` | `16px` | `margin-inline-start` |
| `--c-search-background-color` | `var(--c-sys-color-surface-default)` | `background` |
| `--c-search-icon-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-search-field-background-color` | `var(--c-sys-color-surface-muted)` | `background` |
| `--c-search-field-border-radius` | `var(--c-sys-radius-md)` | `border-radius` |
| `--c-search-field-size-min-height` | `32px` | `min-height` |
| `--c-search-field-spacing-padding` | `0` | `padding` |
| `--c-search-history-item-border-color` | `var(--c-sys-color-border-default)` | `border-bottom` |
| `--c-search-history-item-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-search-history-item-size-min-height` | `44px` | `min-height` |
| `--c-search-history-spacing-padding` | `8px 16px 24px` | `padding` |
| `--c-search-icon-spacing` | `8px` | `margin-inline-end` |
| `--c-search-label-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-search-label-font-size` | `16px` | `font-size` |
| `--c-search-label-spacing-inline-end` | `10px` | `margin-inline-end` |
| `--c-search-opacity-disabled` | `0.6` | `opacity` |
| `--c-search-select-icon-size` | `18px` | `font-size` |
| `--c-search-select-icon-spacing` | `2px` | `margin-inline-start` |
| `--c-search-select-size-max-width` | `120px` | `max-width` |
| `--c-search-select-size-min-width` | `96px` | `min-width` |
| `--c-search-size-icon` | `16px` | `font-size` |
| `--c-search-size-min-height` | `32px` | `min-height` |
| `--c-search-spacing-padding` | `0` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-search-action-text-color: var(--c-sys-color-content-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
