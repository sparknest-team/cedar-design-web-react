## API

从 `@cedar-design/ui-react/time` 导入 `Time`、`TimePicker`、`TimeProps`、`TimePickerProps`、`TimeInstance`、`TimePickerInstance`、`TimeModelValue`、`TimeValue`、`TimeStep`、`TimeDisabledRules` 等类型，从 `@cedar-design/ui-react/time/style` 导入组件样式。

字段只要显式传入 `value` 属性就进入受控模式，即使传入的值是 `undefined`。非受控用法请省略 `value` 并设置 `defaultValue`。在较矮的视口上时间面板内部可滚动，底部操作按钮保持可见。

### Time Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控时间值（`string \| number \| Date \| null \| undefined`）；只要传入该属性即启用受控模式。 | `TimeModelValue` | `-` |
| `defaultValue` | 非受控模式下的初始时间值（`string \| number \| Date`）。 | `TimeValue` | `-` |
| `placeholder` | 输入占位文本。 | `string` | `-` |
| `format` | 时间展示与输出格式（开启 `use12Hours` 时默认 `'hh:mm:ss a'`）。 | `string` | `'HH:mm:ss'` |
| `defaultFormat` | 未指定 `format` 时的备用时间格式。 | `string` | `-` |
| `use12Hours` | 是否启用十二小时制展示。 | `boolean` | `false` |
| `step` | 配置时、分、秒的递增步长（`{ hour?: number; minute?: number; second?: number }`）。 | `TimeStep` | `-` |
| `min` | 包含端点的最小可选时间下限（如 `'09:00:00'`）。 | `string` | `-` |
| `max` | 包含端点的最大可选时间上限（如 `'18:00:00'`）。 | `string` | `-` |
| `disabledHours` | 返回禁用的小时列表（按 24 小时制计算）。 | `() => number[]` | `-` |
| `disabledMinutes` | 返回指定小时下禁用的分钟列表。 | `(hour?: number) => number[]` | `-` |
| `disabledSeconds` | 返回指定小时与分钟下禁用的秒列表。 | `(hour?: number, minute?: number) => number[]` | `-` |
| `hideDisabledOptions` | 是否在滚动列中隐藏被禁用的时间选项。 | `boolean` | `false` |
| `disableConfirm` | 启用后有效时间选择会立即提交；设为 `false` 时需显式确认。 | `boolean` | `false` |
| `editMode` | 编辑模式：`direct` 为直输带下拉面板，`click` 或 `dblclick` 为延迟弹层编辑。 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | 时间弹层或编辑层的受控展开状态。 | `boolean` | `-` |
| `defaultOpen` | 时间弹层或编辑层的非受控初始展开状态。 | `boolean` | `false` |
| `openTriggerTarget` | 配置点击整个字段或仅点击右侧图标时打开面板。 | `'field' \| 'icon'` | `'field'` |
| `inputEditable` | 直输模式下是否允许在输入框内手输时间文本。 | `boolean` | `true` |
| `popupContainer` | 顶层弹层挂载容器配置（优先级高于 `popupProps`），传 `false` 时在原位挂载。 | `string \| HTMLElement \| false` | `-` |
| `popupProps` | 直输模式下的下拉弹层展示属性，可设置弹层外观并接收 `onOpen`、`onClose` 通知；打开状态和 `onOpenChange` 统一设置在字段顶层。 | `TimePopupPresentationProps<Partial<TriggerProps>>` | `-` |
| `timePickerProps` | 配置内嵌时间面板的展示属性；数据模型、约束规则和事件统一由 `Time` 字段提供。 | `TimePanelPresentationProps<TimePickerProps>` | `-` |
| `disabled` | 是否禁用字段。直输模式下，外层原生 `fieldset` 禁用时会关闭时间面板并丢弃未提交的草稿；首个 `legend` 内的控件遵循原生例外。 | `boolean` | `false` |
| `readOnly` | 是否启用只读模式。 | `boolean` | `false` |
| `readPretty` | 是否切换为格式化的纯阅读展示内容。 | `boolean` | `false` |
| `emptyText` | 阅读态或延迟编辑入口在空值时显示的占位文案。 | `string` | `'-'` |
| `size` | 控件尺寸，同时应用于直输字段和延迟编辑入口。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 直输字段外观变体。 | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `hint` | 直输字段是否启用浮动提示布局。 | `boolean` | `false` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | 显示加载反馈，同时保持编辑入口可打开。 | `boolean` | `false` |
| `loadingMode` | 加载状态指示器样式模式。 | `'default' \| 'line'` | `'default'` |
| `clearable` | 是否启用清空入口。 | `boolean` | `true` |
| `emptyValue` | 配置清空操作写入的值或工厂函数。直输模式下，若回调同步替换值、禁用字段或卸载组件，本次清空会被取消。 | `TimeModelValue \| (() => TimeModelValue)` | `undefined` |
| `emptyValues` | 判定为空的传入值集合。 | `readonly unknown[]` | `[null, undefined, '']` |
| `beforeCommit` | 守卫延迟编辑的显式保存，接收包含 `value` 和 `previousValue` 的对象、完成回调 `done` 以及带取消信号 `signal` 的上下文。 | `(payload: { value: TimeModelValue; previousValue: TimeModelValue }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | `-` |

### Time Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 自定义触发器节点。 |
| `prefix` | `ReactNode` | 直输字段装饰框前缀内容。 |
| `suffix` | `ReactNode` | 直输字段装饰框后缀内容。 |
| `renderSelected` | `() => ReactNode` | 自定义已选值的触发器展示内容。 |
| `renderSuffixIcon` | `(scope: { focus: boolean; popupOpen: boolean }) => ReactNode` | 自定义右侧触发图标。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮图标。 |
| `renderRead` | `(scope: { value: TimeModelValue; text: string }) => ReactNode` | 自定义 `readPretty` 纯阅读态展示内容。 |
| `renderExtra` | `() => ReactNode` | 自定义时间面板底部附加内容。 |
| `renderActions` | `(scope: { value?: TimeValue; canConfirm: boolean; confirm(): boolean }) => ReactNode` | 自定义时间面板底部操作区，可通过 `canConfirm` 控制确认按钮禁用状态。 |

### Time Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: TimeModelValue) => void` | 时间值提交更新时触发，用于更新受控值。 |
| `onChange` | `(value: TimeModelValue, date: Date \| undefined) => void` | 已提交值发生变化时在 `onValueChange` 之后触发，同时提供解析后的 `Date` 对象。 |
| `onSelect` | `(value: string, date: Date) => void` | 面板内草稿选择变更时触发；取消弹层编辑后，排队的时间选值会被丢弃。 |
| `onOpenChange` | `(open: boolean) => void` | 编辑层或下拉面板请求展开或关闭时触发。 |
| `onClear` | `() => void` | 执行清空操作时触发。直输模式下，若回调同步替换值、禁用字段或卸载组件，本次清空会被取消。 |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 点击字段容器时触发。 |
| `onFocus` | `(event: FocusEvent<HTMLDivElement>) => void` | 字段获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLDivElement>) => void` | 字段失去焦点时触发。 |

### Time Methods

`Time` 的 `ref`（类型 `TimeInstance`）提供以下方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 直输模式下聚焦输入框，延迟编辑模式下请求打开编辑层（范围字段中 `0` 对应开始端，`1` 对应结束端）。 |
| `blur` | `() => void` | 移除字段内活动焦点并关闭已展开的时间面板。 |

### TimePicker Props

`TimePicker` 为独立的时间滚轮选择面板组件。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `type` | 面板选择类型（单时间点或时间范围）。 | `'time' \| 'time-range'` | `'time'` |
| `value` | 受控时间值；显式传入 `value` 属性即进入受控模式。 | `TimeValue` | `-` |
| `defaultValue` | 非受控初始时间值。 | `TimeValue` | `-` |
| `format` | 时间格式字符串（开启 `use12Hours` 时默认 `'hh:mm:ss a'`）。 | `string` | `'HH:mm:ss'` |
| `defaultFormat` | 未指定 `format` 时的备用时间格式。 | `string` | `-` |
| `use12Hours` | 是否启用十二小时制。 | `boolean` | `false` |
| `step` | 时、分、秒步长配置。 | `TimeStep` | `-` |
| `min` | 包含端点的最小可选时间。 | `string` | `-` |
| `max` | 包含端点的最大可选时间。 | `string` | `-` |
| `disabledHours` | 返回禁用的小时列表。 | `() => number[]` | `-` |
| `disabledMinutes` | 返回禁用的分钟列表。 | `(hour?: number) => number[]` | `-` |
| `disabledSeconds` | 返回禁用的秒列表。 | `(hour?: number, minute?: number) => number[]` | `-` |
| `hideDisabledOptions` | 是否隐藏禁用的时间选项。 | `boolean` | `false` |
| `disableConfirm` | 启用后有效选择立即提交；设为 `false` 时需显式点击确认。 | `boolean` | `false` |
| `disabled` | 是否禁用面板交互。 | `boolean` | `false` |
| `readOnly` | 是否为只读面板。 | `boolean` | `false` |
| `showNextDay` | 范围模式下跨日时间段是否显示次日标记。 | `boolean` | `false` |

### TimePicker Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | 自定义面板底部附加内容。 |
| `renderActions` | `(scope: { value?: TimeValue; canConfirm: boolean; confirm(): boolean }) => ReactNode` | 自定义面板底部操作区；通过 `canConfirm` 控制确认按钮的禁用状态。 |

### TimePicker Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onSelect` | `(value: string, date: Date) => void` | 草稿选择变更时触发。同一次渲染前连续编辑多个时间列时，每次编辑都会基于最新草稿计算。 |
| `onValueChange` | `(value: string) => void` | 已提交的模型值发生变更时触发。 |
| `onChange` | `(value: string, date: Date) => void` | 已提交的模型值发生变更时在 `onValueChange` 之后触发。 |
| `onConfirm` | `(value: string, date: Date) => void` | 有效确认提交完成时触发。 |

### TimePicker Methods

`TimePicker` 的 `ref`（类型 `TimePickerInstance`，即 `HTMLDivElement`）指向独立面板根容器元素。

## Types

```ts
import {
  Time,
  TimePicker,
  type TimeActionsSlotProps,
  type TimeDisabledRules,
  type TimeEmits,
  type TimeExpose,
  type TimeInstance,
  type TimeModelValue,
  type TimePanelPresentationProps,
  type TimePickerEmits,
  type TimePickerInstance,
  type TimePickerProps,
  type TimePickerSlots,
  type TimePopupPresentationProps,
  type TimeProps,
  type TimeReadSlotProps,
  type TimeSlots,
  type TimeStep,
  type TimeSuffixIconSlotProps,
  type TimeValue,
  type TimeWheelPresentationProps,
} from '@cedar-design/ui-react'
```

```ts
export type TimeModelValue = TimeValue|null|undefined
export type TimePickerProps = SingleProps | (TimeRangePickerProps & {type:"time-range"})
export type TimePickerInstance = HTMLDivElement
export type TimeReadSlotProps = Parameters<NonNullable<TimeProps["renderRead"]>>[0]
export type TimeActionsSlotProps = Parameters<NonNullable<TimeProps["renderActions"]>>[0]
export type TimeSuffixIconSlotProps = Parameters<NonNullable<TimeProps["renderSuffixIcon"]>>[0]
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-time-picker-border-color` | `var(--c-color-neutral-3)` | `border`, `border-bottom`, `border-inline-end`, `border-top` |
| `--c-time-picker-border-radius` | `var(--c-border-radius-md)` | `border-radius` |
| `--c-time-picker-box-shadow` | `var(--c-shadow1-down)` | `box-shadow` |
| `--c-time-picker-cell-background-color-active` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-time-picker-cell-background-color-hover` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-time-picker-cell-font-size` | `var(--c-font-size-body-3)` | `font-size` |
| `--c-time-picker-cell-font-weight` | `var(--c-font-weight-500)` | `font-weight` |
| `--c-time-picker-cell-font-weight-active` | `var(--c-font-weight-500)` | `font-weight` |
| `--c-time-picker-cell-height` | `var(--c-size-6)` | `height`, `line-height`, `padding-block` |
| `--c-time-picker-cell-padding-left` | `var(--c-spacing-9)` | `padding-inline-start` |
| `--c-time-picker-cell-spacing` | `var(--c-spacing-2)` | `height`, `padding`, `padding-block` |
| `--c-time-picker-cell-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-time-picker-cell-text-color-disabled` | `var(--c-sys-color-content-decorative)` | `color` |
| `--c-time-picker-column-height` | `224px` | `block-size`, `height`, `padding-block` |
| `--c-time-picker-column-width` | `var(--c-size-16)` | `width` |
| `--c-time-picker-footer-extra-font-size` | `var(--c-font-size-body-1)` | `font-size` |
| `--c-time-picker-footer-padding` | `var(--c-spacing-4)` | `padding` |
| `--c-time-picker-popover-body-reserve` | `128px` | `block-size`, `height`, `padding-block` |
| `--c-time-picker-popover-column-max-height` | `224px` | `block-size`, `height`, `padding-block` |
| `--c-time-picker-popover-gap` | `32px` | `max-width`, `min-inline-size` |
| `--c-time-picker-range-gap` | `var(--c-spacing-6)` | `gap` |
| `--c-time-picker-range-next-day-font-size` | `var(--c-font-size-body-1)` | `font-size` |
| `--c-time-picker-range-panel-title-gap` | `var(--c-spacing-3)` | 组件样式 |
| `--c-time-picker-range-panel-title-line-height` | `22px` | `line-height` |
| `--c-time-picker-range-panel-title-padding-horizontal` | `var(--c-spacing-6)` | `padding` |
| `--c-time-picker-range-panel-title-padding-vertical` | `var(--c-spacing-3)` | `padding` |
| `--c-time-picker-range-wrapper-padding` | `var(--c-spacing-4)` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-time-picker-border-color: var(--c-color-neutral-3);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
