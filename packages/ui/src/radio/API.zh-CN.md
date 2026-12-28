## API

从 `@cedar-design/ui-react/radio` 导入 `Radio`、`RadioGroup`、`RadioProps`、`RadioGroupProps`、`RadioOption`、`RadioValue`、`RadioInstance` 和 `RadioGroupInstance`。按需样式入口为 `@cedar-design/ui-react/radio/style`。

### Radio Props

原生表单重置时，非受控项恢复初始值，受控项保留已接受的值，且重置不触发选择回调。输入法组字期间，单选框跳过键盘激活。启用延迟编辑弹层后，连续操作会逐次更新草稿；取消弹层后，已排队的点击和按键会被丢弃。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `modelValue` | 独立单选的受控模型值；当模型等于选项自身的 `value` 时显示为选中 | `RadioValue \| null` | `undefined` |
| `defaultValue` | 独立单选的非受控初始模型值 | `RadioValue \| null` | `null` |
| `value` | 当前选项对应的值（`string \| number \| boolean`） | `RadioValue` | `true` |
| `variant` | 选择普通单选、胶囊分段（capsule）、围合分段（enclosed）或紧贴线框按钮（outline）外观 | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` |
| `size` | 分段控件尺寸（`xs`–`xl`）；未设置时继承分组或表单 | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `undefined` |
| `status` | 选中态语义色彩状态；未设置时继承分组 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `disabled` | 是否禁用；禁用控件不可操作 | `boolean` | `undefined` |
| `readOnly` | 是否只读；只读控件仍可聚焦并保持原选择 | `boolean` | `undefined` |
| `name` | 原生单选输入的 `name`；子项未指定时继承分组名称 | `string` | `-` |
| `form` | 原生 `form` 属性，作用于内部单选输入 | `string` | `-` |
| `required` | 原生 `required` 属性，作用于内部单选输入 | `boolean` | `-` |
| `ariaLabel` | 单选输入的可访问名称（也可使用原生 `aria-label`）；没有可见标签时请提供可访问名称 | `string` | `-` |
| `iconSize` | 普通单选外观下的图标尺寸 | `number \| string` | `-` |
| `checkedColor` | 普通单选外观下的选中态颜色 | `string` | `-` |
| `uncheckedColor` | 普通单选外观下的未选中态颜色 | `string` | `-` |
| `ripple` | 普通单选外观下是否开启水波效果 | `boolean` | `true` |
| `uninjectGroupContext` | 挂载时脱离外层 `Radio.Group` 上下文以独立管理状态 | `boolean` | `false` |
| `editMode` | 独立单选的编辑模式；使用 `'click'` 或 `'dblclick'` 启用延迟编辑弹层 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | 延迟编辑弹层的受控打开状态 | `boolean` | `undefined` |
| `defaultOpen` | 延迟编辑弹层的非受控默认打开状态 | `boolean` | `false` |
| `popupContainer` | 延迟编辑弹层的挂载容器，`false` 表示原地挂载 | `string \| HTMLElement \| false` | `undefined` |
| `beforeCommit` | 检查延迟编辑提交的守卫函数，支持返回布尔值、Promise 或调用 `done`，并可通过 `context.signal` 感知取消 | `CommitGuard<RadioValue \| null>` | `-` |
| `clearable` | 延迟编辑弹层是否提供清除动作 | `boolean` | `false` |
| `emptyValue` | 字段清除时写入的值，省略时回退为 `defaultValue` | `(RadioValue \| null) \| (() => RadioValue \| null)` | `undefined` |
| `emptyValues` | 字段判空值列表 | `readonly unknown[]` | `[null, undefined, '']` |
| `readPretty` | 是否以阅读态展示 | `boolean` | `undefined` |
| `emptyText` | 阅读态下值为空时的展示文案 | `string` | `'-'` |

### Radio Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { checked: boolean; disabled: boolean }) => ReactNode)` | 选项标签内容，支持根据已选与禁用状态渲染；没有可见标签时请提供可访问名称 |
| `renderRadio` | `(state: { checked: boolean; disabled: boolean }) => ReactNode` | 普通单选外观下根据已选与禁用状态自定义控件内容 |
| `checkedIcon` | `ReactNode` | 普通单选外观下替换选中态图标 |
| `uncheckedIcon` | `ReactNode` | 普通单选外观下替换未选中态图标 |
| `renderRead` | `(value: RadioValue \| null, text: string) => ReactNode` | 自定义阅读态展示内容 |

### Radio Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: RadioValue \| null) => void` | 模型值更新通知，触发顺序先于 `onChange` |
| `onChange` | `(value: RadioValue \| null, event?: Event) => void` | 选择变更回调；存在原生事件时同时提供该事件 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层打开状态变更回调 |

### Radio Methods

通过 `ref`（类型 `RadioInstance`）可调用以下方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `select` | `() => void` | 选中当前单选框（禁用、只读或已选中时不生效） |
| `focus` | `(options?: FocusOptions) => void` | 聚焦单选输入（延迟编辑模式下聚焦或展开编辑器） |
| `blur` | `() => void` | 使单选输入或延迟编辑器失焦 |

### RadioGroup Props

`Radio.Group` 与 `RadioGroup` 两个入口指向同一分组组件，可提供 `options` 或子单选框（子项可在挂载时通过 `uninjectGroupContext` 独立管理）。原生表单重置时，非受控组恢复初始值，受控组保留已接受的值；组内选项分属不同表单时，保留另一个表单已选中的选项，且重置不触发选择回调。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 分组受控选中值 | `RadioValue \| null` | `undefined` |
| `defaultValue` | 分组非受控初始选中值 | `RadioValue \| null` | `null` |
| `options` | 选项列表，支持基础值、选项对象，或接收空查询 `""` 和 `{ signal }` 的同步/异步加载函数 | `readonly ChoiceOptionInput[] \| ((query: string, context: { signal: AbortSignal }) => readonly ChoiceOptionInput[] \| Promise<readonly ChoiceOptionInput[]>)` | `-` |
| `fieldNames` | 映射选项对象中的 `value`、`label`、`disabled` 和 `readonly` 字段名 | `ChoiceFieldNames` | `-` |
| `orientation` | 组内单选项排列方向 | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `block` | 是否撑满父容器宽度；分段外观水平排列时各选项等宽分布 | `boolean` | `false` |
| `size` | 分组尺寸（未指定时依次继承表单尺寸、全局配置尺寸或 `'md'`） | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `status` | 组内选中项继承的语义色彩状态 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `variant` | 组内单选项外观（普通单选、胶囊分段、围合分段或紧贴线框按钮） | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` |
| `name` | 分组名称；提供时组内未单独覆盖 `name` 的原生输入共用该名称 | `string` | `-` |
| `disabled` | 是否整组禁用 | `boolean` | `undefined` |
| `readOnly` | 是否整组只读 | `boolean` | `undefined` |
| `ariaLabel` | 单选组（`role="radiogroup"`）的可访问名称（也支持原生 `aria-label`） | `string` | `-` |
| `editMode` | 编辑模式；使用 `'click'` 或 `'dblclick'` 启用延迟编辑。弹层打开后连续操作会逐次更新草稿；取消弹层后已排队的点击和按键会被丢弃 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | 延迟编辑弹层的受控打开状态 | `boolean` | `undefined` |
| `defaultOpen` | 延迟编辑弹层的非受控默认打开状态 | `boolean` | `false` |
| `popupContainer` | 延迟编辑弹层的挂载容器 | `string \| HTMLElement \| false` | `undefined` |
| `beforeCommit` | 检查延迟编辑提交的守卫函数 | `CommitGuard<RadioValue \| null>` | `-` |
| `clearable` | 延迟编辑弹层是否提供清除动作 | `boolean` | `false` |
| `emptyValue` | 清除时写入的值，省略时回退为 `defaultValue` | `(RadioValue \| null) \| (() => RadioValue \| null)` | `undefined` |
| `emptyValues` | 字段判空值列表 | `readonly unknown[]` | `[null, undefined, '']` |
| `readPretty` | 是否以阅读态展示 | `boolean` | `undefined` |
| `emptyText` | 阅读态下值为空时的展示文案 | `string` | `'-'` |

### RadioGroup Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 未传入 `options` 时渲染的子单选框内容 |
| `renderLabel` | `(state: { data: RadioOption; checked: boolean }) => ReactNode` | 使用 `options` 时自定义选项标签渲染 |
| `renderRadio` | `(state: { checked: boolean; disabled: boolean }) => ReactNode` | 普通单选外观下自定义组内选项控件内容 |
| `renderRead` | `(value: RadioValue \| null, text: string) => ReactNode` | 自定义阅读态展示内容 |

### RadioGroup Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: RadioValue \| null) => void` | 选中值更新通知，触发顺序先于 `onChange` |
| `onChange` | `(value: RadioValue \| null, event?: Event) => void` | 选中值变更回调；存在原生事件时同时提供该事件 |
| `onLoadError` | `(reason: unknown) => void` | `options` 加载函数执行失败时的错误回调 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层打开状态变更回调 |
| `onKeyDown` | `(event: React.KeyboardEvent<HTMLDivElement>) => void` | 键盘按下回调。方向键、`Home` 和 `End` 可在组内导航，左右键遵循阅读方向；回调可调用 `preventDefault()` 阻止导航。输入法组字期间跳过激活与组内导航；方向键导航会跳过原生禁用 `fieldset` 中的单选项，首个 `legend` 中可用的控件仍参与导航 |

### RadioGroup Methods

直排单选组（非阅读态且 `editMode="direct"`）的 `ref`（类型 `RadioGroupInstance`）指向根 `HTMLDivElement`。

## Types

```ts
import {
  RadioGroup,
  Radio,
  type RadioEmits,
  type RadioExpose,
  type RadioGroupEmits,
  type RadioGroupInstance,
  type RadioGroupProps,
  type RadioGroupSlots,
  type RadioInstance,
  type RadioOption,
  type RadioProps,
  type RadioSlots,
  type RadioValue,
  type RadioVariant,
} from '@cedar-design/ui-react'
```

```ts
export type RadioValue = string | number | boolean
export type RadioVariant = (typeof radioVariants)[number]
export type RadioInstance = RadioExpose
export type RadioGroupInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-radio-action-padding` | `calc((var(--c-internal-radio-mask-height) / 2) - (var(--c-radio-control-size) / 2))` | `padding` |
| `--c-radio-animation-duration` | `var(--c-sys-motion-duration-slow)` | `transition` |
| `--c-radio-control-background-color` | `var(--c-sys-color-surface-default)` | `background` |
| `--c-radio-control-border-width` | `2px` | `border` |
| `--c-radio-control-color` | `var(--c-sys-color-border-default)` | `border-color`, `color` |
| `--c-radio-control-color-checked` | `var(--c-sys-color-accent)` | `background`, `border-color`, `color` |
| `--c-radio-control-color-disabled` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-radio-control-color-error` | `var(--c-sys-color-content-danger)` | 组件样式 |
| `--c-radio-control-size` | `14px` | `font-size`, `height`, `padding`, `width` |
| `--c-radio-group-gap` | `var(--c-sys-space-7)` | `gap` |
| `--c-radio-label-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-radio-label-gap` | `var(--c-sys-space-4)` | `margin-inline-start` |
| `--c-radio-label-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-radio-label-text-color-disabled` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-radio-outline-border-radius` | `var(--c-sys-control-border-radius)` | `border-bottom-left-radius`, `border-bottom-right-radius`, `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-top-left-radius`, `border-top-right-radius` |
| `--c-radio-segment-border-radius` | `var(--c-sys-control-border-radius)` | `border-radius` |
| `--c-radio-status-danger-background-color` | `var(--c-radio-status-danger-color)` | `background` |
| `--c-radio-status-danger-color` | `var(--c-sys-color-status-danger)` | `background`, `border-color`, `box-shadow`, `color` |
| `--c-radio-status-danger-text-color` | `var(--c-sys-color-content-on-danger)` | `color` |
| `--c-radio-status-default-background-color` | `var(--c-radio-status-default-color)` | `background` |
| `--c-radio-status-default-color` | `var(--c-sys-color-status-default)` | `background`, `border-color`, `color` |
| `--c-radio-status-default-text-color` | `var(--c-sys-color-content-on-default)` | `color` |
| `--c-radio-status-info-background-color` | `var(--c-radio-status-info-color)` | `background` |
| `--c-radio-status-info-color` | `var(--c-sys-color-status-info)` | `background`, `border-color`, `color` |
| `--c-radio-status-info-text-color` | `var(--c-sys-color-content-on-info)` | `color` |
| `--c-radio-status-primary-background-color` | `var(--c-radio-status-primary-color)` | `background` |
| `--c-radio-status-primary-color` | `var(--c-sys-color-action-primary)` | `background`, `border-color`, `color` |
| `--c-radio-status-primary-text-color` | `var(--c-sys-color-content-on-action)` | `color` |
| `--c-radio-status-secondary-background-color` | `var(--c-radio-status-secondary-color)` | `background` |
| `--c-radio-status-secondary-color` | `var(--c-sys-color-status-secondary)` | `background`, `border-color`, `color` |
| `--c-radio-status-secondary-text-color` | `var(--c-sys-color-content-on-secondary)` | `color` |
| `--c-radio-status-success-background-color` | `var(--c-radio-status-success-color)` | `background` |
| `--c-radio-status-success-color` | `var(--c-sys-color-status-success)` | `background`, `border-color`, `color` |
| `--c-radio-status-success-text-color` | `var(--c-sys-color-content-on-success)` | `color` |
| `--c-radio-status-tertiary-background-color` | `var(--c-radio-status-tertiary-color)` | `background` |
| `--c-radio-status-tertiary-color` | `var(--c-sys-color-status-tertiary)` | `background`, `border-color`, `color` |
| `--c-radio-status-tertiary-text-color` | `var(--c-sys-color-content-on-tertiary)` | `color` |
| `--c-radio-status-warning-background-color` | `var(--c-radio-status-warning-color)` | `background` |
| `--c-radio-status-warning-color` | `var(--c-sys-color-status-warning)` | `background`, `border-color`, `color` |
| `--c-radio-status-warning-text-color` | `var(--c-sys-color-content-on-warning)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-radio-action-padding: calc((var(--c-internal-radio-mask-height) / 2) - (var(--c-radio-control-size) / 2));
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
