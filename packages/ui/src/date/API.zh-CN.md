## API

从 `@cedar-design/ui-react/date` 导入 `Date`、`DatePicker` 及其属性与实例类型，从 `@cedar-design/ui-react/date/style` 导入组件样式。

字段只要传入 `value` 属性就进入受控模式，即使传入的是 `undefined`；非受控用法请省略 `value` 并设置 `defaultValue`。在日历上更改日期时，已选中的时分秒和毫秒会保持原样；模型为 `Date` 或时间戳时，重新选择同一天也会保留原来选中的重复当地时间。

### Date Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控日期值（传入属性即进入受控模式，包括 `undefined`）。 | `DateSelection` | - |
| `defaultValue` | 非受控初始日期值。 | `DateSelection` | - |
| `type` | 日历的选择粒度。 | `'date' \| 'year' \| 'quarter' \| 'month' \| 'week'` | `'date'` |
| `showTime` | 是否同时选择具体时刻。 | `boolean` | `false` |
| `multiple` | 是否启用多日期选择模式。 | `boolean` | `false` |
| `format` | 配置字段显示与手输解析格式。 | `string \| ((date: Date) => string)` | - |
| `valueFormat` | 模型序列化输出格式字符串。 | `string` | - |
| `timeZone` | 指定 IANA 时区。`Date` 对象和时间戳代表确定的时刻，字符串按指定时区的当地时间解释；夏令时跳过的不存在时间会被拒绝，重复时间的字符串取第一次出现。 | `string` | - |
| `min` | 可选的最小日期或时刻下界。 | `DateValue`（`Date \| string \| number`） | - |
| `max` | 可选的最大日期或时刻上界。 | `DateValue`（`Date \| string \| number`） | - |
| `disabledDate` | 判断日期是否禁用的回调，接收当前日期与端点标识。 | `(date: Date, side: DateSide) => boolean` | - |
| `disabledTime` | 限制指定日期下可选时分秒的回调，接收当前日期与端点标识。 | `(date: Date, side: DateSide) => DateDisabledTime` | - |
| `timePickerProps` | 时间列配置（如 `format`、`defaultValue`、`step`、`use12Hours`、`hideDisabledOptions`）。 | `DateTimePickerOptions` | `{}` |
| `editMode` | 编辑模式，支持直输锚定浮层或点击/双击打开延迟编辑器。 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | 受控控制日历浮层或编辑层的展开状态。 | `boolean` | - |
| `defaultOpen` | 非受控初始展开状态。 | `boolean` | `false` |
| `openTriggerTarget` | 配置点击整个字段或仅点击右侧图标打开面板。 | `'field' \| 'icon'` | `'field'` |
| `inputEditable` | 直输模式下输入框是否允许手动键入日期文本。 | `boolean` | `true` |
| `popupContainer` | 在字段上设置浮层挂载容器；顶层挂载配置优先于 `popupProps.popupContainer`，传 `false` 时原地挂载。 | `PopupContainer` | - |
| `popupProps` | 直输模式下弹层的外观和定位配置（可用 `DatePopupOptions` 做类型检查；打开状态与回调请直接设置在字段上）。矮屏视口下直输弹层会自动滚动面板主体并保持底部操作按钮可见。 | `DatePopupOptions` | `{}` |
| `datePickerProps` | 配置内嵌日历面板的展示项；值模型、校验规则和事件回调均在字段顶层设置。 | `DatePickerOptions` | `{}` |
| `disabled` | 禁用编辑。原生 `fieldset` 禁用时，延迟编辑层会关闭并丢弃草稿（仅通过图标打开的模式会隐藏编辑按钮并保留可读的日期摘要）；直输模式下会关闭日历并丢弃日历或文本草稿。首个 `legend` 内的控件遵循原生例外。 | `boolean` | - |
| `readOnly` | 设为只读状态，禁止修改。 | `boolean` | - |
| `readPretty` | 切换为格式化后的纯阅读态展示内容。 | `boolean` | - |
| `size` | 控件尺寸，同时应用于直输字段和延迟编辑触发入口。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `variant` | 直输字段外观变体。 | `'filled' \| 'outline' \| 'standard'` | - |
| `hint` | 直输字段是否启用浮动占位提示。 | `boolean` | - |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | 显示加载反馈，期间编辑入口仍可打开。 | `boolean` | `false` |
| `loadingMode` | 加载指示样式。 | `'default' \| 'line'` | `'default'` |
| `placeholder` | 未选值时的占位文本。 | `string` | - |
| `separator` | 多选日期展示文本的分隔符。 | `string` | `', '` |
| `clearable` | 是否启用清空按钮。 | `boolean` | `true` |
| `emptyValue` | 配置清空时写入的目标值。直输字段清空时，若空值工厂函数同步替换受控值、锁定端点或卸载字段，本次清空会取消。 | `DateSelection \| (() => DateSelection)` | - |
| `emptyValues` | 配置哪些传入值会被判定为空值。 | `readonly unknown[]` | - |
| `emptyText` | 阅读态下空值的占位文本。 | `string` | `'-'` |
| `beforeCommit` | 守卫显式保存操作；回调接收 `{ value, previousValue }`、完成回调 `done` 以及带取消信号 `signal` 的上下文。 | `CommitGuard<DateSelection>` | - |
| `disableConfirm` | 内嵌面板是否在有效选择后跳过确认直接提交。 | `boolean` | `false` |
| `pickerValue` | 受控日历面板当前浏览视口日期。 | `DateSelection` | - |
| `defaultPickerValue` | 非受控初始日历视口日期。 | `DateSelection` | - |
| `shortcuts` | 快捷日期选项列表。 | `readonly DateShortcut[]` | `[]` |
| `shortcutsPosition` | 快捷项栏在面板中的位置。 | `'left' \| 'bottom' \| 'right'` | `'bottom'` |
| `previewShortcut` | 悬停或聚焦快捷项时是否在面板中预览对应日期。 | `boolean` | `true` |
| `dayStartOfWeek` | 一周起始日（`0` 为周日，`1` 为周一）。 | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` |
| `showCurrent` | 是否在日历中高亮标记当天。 | `boolean` | `true` |
| `showNowButton` | 面板底部操作区是否显示“此刻/今天”快捷按钮。 | `boolean` | `true` |
| `abbreviation` | 星期表头是否使用缩写文案。 | `boolean` | `true` |

### Date Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderTrigger` | `(scope: DateTriggerScope) => ReactNode` | 替换延迟编辑或自定义触发按钮，接收 `{ value, text, open, buttonProps }`，需将 `buttonProps` 透传到新按钮。 |
| `renderSelected` | `() => ReactNode` | 自定义直输字段内已选值的展示内容。 |
| `renderSuffixIcon` | `(scope: DateSuffixIconScope) => ReactNode` | 自定义字段右侧展开图标，接收 `{ focus, popupOpen }`。 |
| `renderClearIcon` | `(scope: ClearIconScope) => ReactNode` | 自定义清空图标按钮。 |
| `renderRead` | `(scope: { value: DateSelection; text: string }) => ReactNode` | 自定义阅读态（`readPretty`）格式化内容。 |
| `prefix` | `ReactNode` | 直输字段前缀节点。 |
| `suffix` | `ReactNode` | 直输字段附加后缀节点。 |
| `dateRender` | `(scope: { date: Date; type?: 'start' \| 'end' }) => ReactNode` | 自定义日历面板内单个日期单元格内容。 |
| `renderExtra` | `() => ReactNode` | 自定义日历面板主体下方的附加内容。 |
| `actions` | `(scope: DateActionScope) => ReactNode` | 自定义面板底部操作按钮区域，接收 `{ confirm, disabled, selectNow, nowDisabled }`。 |

### Date Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | 已提交的日期值更新时触发，用于回写受控 `value`。 |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | 监听草稿选择变化。取消弹层编辑后，随后到达的旧日期选择、快捷项和日历翻页事件会被丢弃；提交手输值时，若在 `onSelect` 中同步替换受控值或卸载字段，该手输的待提交更新会取消。 |
| `onChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | 已提交的模型值实际发生变化时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 通知日历浮层或编辑层的展开或关闭请求。 |
| `onClear` | `() => void` | 点击清空按钮完成清空操作时触发。 |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | 日历翻页导航时先触发，报告拟显示的视口值。 |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | 日历翻页导航时紧随 `onPickerValueUpdate` 触发，提供视口日期对象与显示文本。 |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | 成功选择某个快捷项时触发。 |
| `onFocus` | `(event: FocusEvent<HTMLElement>) => void` | 字段获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLElement>) => void` | 字段失去焦点时触发。 |
| `onClick` | `(event: MouseEvent<HTMLElement>) => void` | 字段发生点击时触发。 |

### Date Methods

通过 `ref`（类型 `DateInstance`）调用以下焦点方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦字段（范围场景下 `0` 对应开始端，`1` 对应结束端）。 |
| `blur` | `() => void` | 使当前字段失去焦点。 |

### DatePicker Props

可通过 `DatePicker` 或 `Date.Picker` 独立使用日历面板。日历网格支持方向键跳过禁用日期移动焦点，`Home` 与 `End` 在当前行内移动焦点；仅移动焦点不会改变已选日期。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控选中日期值。 | `DateSelection` | - |
| `defaultValue` | 非受控初始日期值。 | `DateSelection` | - |
| `disableConfirm` | 启用后有效选择会立即提交；设为 `false` 时需显式点击确认提交。若选择回调同步替换受控值或切换到显式确认，原提议不会立即提交。 | `boolean` | `true` |
| `type` | 日历面板的选择粒度。 | `'date' \| 'year' \| 'quarter' \| 'month' \| 'week'` | `'date'` |
| `showTime` | 是否启用时间滚轮列选择具体时刻；连续编辑时间列时，后一次选择基于最新草稿并重新检查禁用时刻。 | `boolean` | `false` |
| `multiple` | 是否允许选择多个日期。 | `boolean` | `false` |
| `format` | 日期格式化配置。 | `string \| ((date: Date) => string)` | - |
| `valueFormat` | 模型序列化格式。 | `string` | - |
| `timeZone` | IANA 时区标识；`Date` 对象和时间戳代表确定时刻，字符串按该时区当地时间解析，跳过的不存在时间被拒绝，重复时间取第一次。 | `string` | - |
| `min` | 最小可选日期或时刻。 | `DateValue` | - |
| `max` | 最大可选日期或时刻。 | `DateValue` | - |
| `disabledDate` | 禁用特定日期，接收当前日期与端点。 | `(date: Date, side: DateSide) => boolean` | - |
| `disabledTime` | 禁用特定时分秒，接收当前日期与端点。 | `(date: Date, side: DateSide) => DateDisabledTime` | - |
| `timePickerProps` | 配置时间列：通过 `timePickerProps.format` 选择时间列与时钟格式（如 `'hh:mm A'` 启用 12 小时制并隐藏秒列，仅编辑分钟时仍保留模型中原有的秒）；通过 `timePickerProps.defaultValue` 在 `showTime` 下为空面板提供初始时刻（字符串按 `timePickerProps.format` 解析，打开面板不改写模型，首次选日期时采用该时刻）。 | `DateTimePickerOptions` | - |
| `pickerValue` | 受控控制当前展示的日历视口页面。 | `DateSelection` | - |
| `defaultPickerValue` | 非受控初始日历视口页面；非受控模式下每次点击翻页箭头都会从最新视口继续前进。 | `DateSelection` | - |
| `shortcuts` | 面板快捷日期项列表。 | `readonly DateShortcut[]` | `[]` |
| `shortcutsPosition` | 快捷日期栏摆放方位。 | `'left' \| 'bottom' \| 'right'` | `'bottom'` |
| `previewShortcut` | 是否在悬停或聚焦快捷项时预览目标日期。 | `boolean` | `true` |
| `dayStartOfWeek` | 一周首日（`0` 为周日）。 | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` |
| `showCurrent` | 是否在网格中标记今天。 | `boolean` | `true` |
| `showNowButton` | 是否显示“此刻/今天”操作按钮。 | `boolean` | `true` |
| `abbreviation` | 星期标题是否使用短名称。 | `boolean` | `true` |
| `disabled` | 是否禁用面板交互。 | `boolean \| readonly boolean[]` | `false` |
| `readonly` | 是否将面板设为只读。 | `boolean` | `false` |
| `emptyValue` | 空值回退配置。 | `DateSelection \| (() => DateSelection)` | - |

### DatePicker Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `dateRender` | `(scope: { date: Date; type?: 'start' \| 'end' }) => ReactNode` | 自定义日期单元格渲染内容。 |
| `renderExtra` | `() => ReactNode` | 自定义面板底部附加说明或扩展内容。 |
| `actions` | `(scope: DateActionScope) => ReactNode` | 自定义面板底部操作区内容。 |

### DatePicker Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | 选择确认提交后触发的模型更新回调。 |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | 草稿选择更新时触发；在 `onSelect` 内同步卸载选择器会取消本次尚未提交的选择。 |
| `onChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | 已提交值发生实际变化时触发。 |
| `onConfirm` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | 点击确认按钮成功提交有效选择时触发。 |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | 翻页导航时先报告拟显示的视口日期值。 |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | 翻页导航时报告视口日期对象与显示文本。 |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | 成功激活某个快捷项时触发。 |

### DatePicker Methods

`ref`（类型 `DatePickerInstance`，即 `HTMLDivElement`）指向独立日历面板根 `div` 元素。

### Date Static Methods

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `Date.setPropsDefaults` | `(defaults: Partial<DateProps>) => void` | 配置 `Date` 字段及其内嵌日历的全局默认属性（例如 `defaultPickerValue`、`showNowButton`）；直接传给组件实例的属性优先。 |
| `DatePicker.setPropsDefaults` | `(defaults: Partial<DatePickerProps>) => void` | 配置独立 `DatePicker` 日历面板的全局默认属性。 |

## Types

```ts
import {
  DatePicker,
  Date,
  type DateChangeArgs,
  type DateDisabledTime,
  type DateEmits,
  type DateEventPayload,
  type DateInstance,
  type DatePickerEmits,
  type DatePickerInstance,
  type DatePickerOptions,
  type DatePickerProps,
  type DatePickerType,
  type DatePopupOptions,
  type DateProps,
  type DateRules,
  type DateShortcut,
  type DateShortcutsPosition,
  type DateSide,
  type DateSuffixIconScope,
  type DateTimePickerOptions,
  type DateTriggerScope,
  type DateType,
  type DateValue,
  type DateValueOptions,
  type DateWeekStart,
} from '@cedar-design/ui-react'
```

```ts
export type DateWeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6
export type DatePickerInstance = HTMLDivElement
export type DateEventPayload = ReturnType<typeof import("./date-value").dateEventPayload>
export type DateChangeArgs = Parameters<NonNullable<import("./DatePicker").DatePickerProps["onChange"]>>
export type DateShortcutsPosition = "left" | "bottom" | "right"
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-date-picker-actions-padding` | `8px 12px` | `padding` |
| `--c-date-picker-body-padding-horizontal` | `var(--c-spacing-7)` | `padding` |
| `--c-date-picker-body-padding-vertical` | `14px` | `padding` |
| `--c-date-picker-box-shadow` | `var(--c-shadow1-down)` | `box-shadow` |
| `--c-date-picker-button-confirm-margin-vertical` | `5px` | `margin` |
| `--c-date-picker-cell-background-color-disabled` | `var(--c-sys-color-surface-muted)` | `background-color` |
| `--c-date-picker-cell-background-color-hover-in-range` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-date-picker-cell-background-color-in-range` | `var(--c-color-primary-light-1)` | `background-color` |
| `--c-date-picker-cell-font-size` | `var(--c-font-size-body-3)` | `font-size` |
| `--c-date-picker-cell-font-weight-in-view` | `var(--c-font-weight-500)` | `font-weight` |
| `--c-date-picker-cell-hover-range-boundary-background-color` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-date-picker-cell-hover-range-boundary-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-date-picker-cell-range-boundary-background-color` | `var(--c-primary-6)` | `background-color` |
| `--c-date-picker-cell-range-boundary-text-color` | `var(--c-color-white)` | `color` |
| `--c-date-picker-cell-text-color-in-view` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-date-picker-cell-text-color-not-in-view` | `var(--c-sys-color-content-decorative)` | `color` |
| `--c-date-picker-container-border-radius` | `var(--c-border-radius-md)` | `border-radius` |
| `--c-date-picker-container-min-height` | `var(--c-size-15)` | `min-height` |
| `--c-date-picker-datetime-popover-width` | `calc(var(--c-date-picker-panel-date-width) + var(--c-date-picker-time-panel-min-width) + 2px)` | `flex`, `width` |
| `--c-date-picker-footer-button-wrapper-padding-horizontal` | `var(--c-spacing-4)` | `padding` |
| `--c-date-picker-footer-button-wrapper-padding-vertical` | `3px` | `padding` |
| `--c-date-picker-footer-extra-font-size` | `var(--c-font-size-body-1)` | `font-size` |
| `--c-date-picker-footer-extra-padding-horizontal` | `var(--c-spacing-9)` | `padding` |
| `--c-date-picker-footer-extra-padding-vertical` | `var(--c-spacing-4)` | `padding` |
| `--c-date-picker-footer-now-height` | `var(--c-size-9)` | `height`, `line-height` |
| `--c-date-picker-header-label-border-radius` | `var(--c-border-radius-sm)` | `border-radius` |
| `--c-date-picker-header-label-padding` | `var(--c-spacing-1)` | `padding` |
| `--c-date-picker-header-padding-horizontal` | `var(--c-spacing-7)` | `padding` |
| `--c-date-picker-header-padding-vertical` | `var(--c-spacing-4)` | `padding` |
| `--c-date-picker-header-title-font-size` | `var(--c-font-size-body-3)` | `font-size` |
| `--c-date-picker-header-title-line-height` | `var(--c-size-6)` | `line-height` |
| `--c-date-picker-panel-background-color` | `var(--c-sys-color-surface-overlay)` | `background` |
| `--c-date-picker-panel-border` | `var(--c-sys-color-border-default)` | `border`, `border-block-start` |
| `--c-date-picker-panel-border-color` | `var(--c-color-neutral-3)` | `border`, `border-bottom`, `border-image`, `border-inline-start`, `border-left`, `border-right`, `border-top` |
| `--c-date-picker-panel-cell-background-color-hover` | `var(--c-sys-color-fill-default)` | `background-color` |
| `--c-date-picker-panel-cell-background-color-selected` | `var(--c-primary-6)` | `background-color` |
| `--c-date-picker-panel-cell-border-radius` | `var(--c-date-picker-panel-cell-circle-height)` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--c-date-picker-panel-cell-boundary-border-radius` | `var(--c-date-picker-panel-cell-circle-height)` | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--c-date-picker-panel-cell-circle-height` | `var(--c-size-6)` | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius`, `height`, `line-height`, `min-width`, `width` |
| `--c-date-picker-panel-cell-padding-vertical` | `var(--c-spacing-2)` | `padding`, `padding-inline-end`, `padding-inline-start` |
| `--c-date-picker-panel-cell-selected-border-radius` | `var(--c-border-radius-circle)` | `border-radius` |
| `--c-date-picker-panel-cell-text-color-hover` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-date-picker-panel-cell-text-color-selected` | `var(--c-color-white)` | `color` |
| `--c-date-picker-panel-current-time-dot-color` | `var(--c-primary-6)` | `background-color` |
| `--c-date-picker-panel-date-width` | `265px` | `flex`, `width` |
| `--c-date-picker-panel-label-background-color-hover` | `var(--c-sys-color-fill-default)` | `background-color` |
| `--c-date-picker-panel-month-width` | `265px` | `width` |
| `--c-date-picker-panel-preferred-width` | `var(--c-date-picker-popover-width)` | `flex`, `width` |
| `--c-date-picker-panel-quarter-width` | `265px` | `width` |
| `--c-date-picker-panel-border-radius` | `8px` | `border-radius` |
| `--c-date-picker-panel-time-cell-spacing-horizontal` | `var(--c-spacing-2)` | `padding` |
| `--c-date-picker-panel-time-cell-width` | `var(--c-size-9)` | `width` |
| `--c-date-picker-panel-time-padding` | `var(--c-spacing-3)` | `padding` |
| `--c-date-picker-panel-time-padding-horizontal` | `var(--c-spacing-5)` | `padding-inline-start` |
| `--c-date-picker-panel-week-width` | `298px` | `flex`, `width` |
| `--c-date-picker-panel-year-width` | `265px` | `width` |
| `--c-date-picker-popover-gap` | `32px` | `max-height`, `max-width` |
| `--c-date-picker-popover-max-height` | `calc(100dvh - var(--c-date-picker-popover-gap))` | `max-height` |
| `--c-date-picker-popover-width` | `calc(var(--c-date-picker-panel-date-width) + 2px)` | `flex`, `width` |
| `--c-date-picker-preview-outline` | `1px dashed var(--c-sys-color-action-primary)` | `outline` |
| `--c-date-picker-quick-time-width` | `76px` | `flex`, `grid-template-columns`, `width` |
| `--c-date-picker-range-panel-min-width` | `224px` | `min-width` |
| `--c-date-picker-range-popover-width` | `calc(var(--c-date-picker-panel-date-width) * 2 + 2px)` | `flex`, `width` |
| `--c-date-picker-row-padding-vertical` | `var(--c-spacing-1)` | `padding` |
| `--c-date-picker-shortcuts-text-color-active` | `var(--c-sys-color-action-primary)` | `color` |
| `--c-date-picker-shortcuts-column-width` | `128px` | `flex`, `width` |
| `--c-date-picker-shortcuts-inline-item-margin-right` | `var(--c-spacing-5)` | `margin-inline` |
| `--c-date-picker-shortcuts-inline-item-margin-vertical` | `5px` | `margin-block` |
| `--c-date-picker-shortcuts-item-padding-horizontal` | `var(--c-spacing-7)` | `padding` |
| `--c-date-picker-shortcuts-item-padding-vertical` | `var(--c-spacing-3)` | `padding` |
| `--c-date-picker-shortcuts-margin-top` | `var(--c-spacing-5)` | `margin` |
| `--c-date-picker-shortcuts-max-height` | `300px` | `max-height` |
| `--c-date-picker-shortcuts-placement-item-margin-vertical` | `5px` | `margin` |
| `--c-date-picker-shortcuts-placement-padding-horizontal` | `var(--c-spacing-4)` | `padding` |
| `--c-date-picker-shortcuts-placement-padding-vertical` | `5px` | `padding` |
| `--c-date-picker-shortcuts-width` | `106px` | `width` |
| `--c-date-picker-switch-icon-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-date-picker-switch-icon-background-color-hover` | `var(--c-sys-color-fill-default)` | `background-color` |
| `--c-date-picker-switch-icon-border-radius` | `var(--c-border-radius-circle)` | `border-radius` |
| `--c-date-picker-switch-icon-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-date-picker-switch-icon-font-size` | `var(--c-font-size-body-1)` | `font-size` |
| `--c-date-picker-switch-icon-margin` | `var(--c-spacing-1)` | `margin-left`, `margin-right` |
| `--c-date-picker-switch-icon-size` | `var(--c-size-6)` | `height`, `width` |
| `--c-date-picker-time-panel-min-width` | `160px` | `flex`, `min-width`, `width` |
| `--c-date-picker-timepicker-height` | `276px` | `height` |
| `--c-date-picker-timepicker-title-font-size` | `var(--c-font-size-body-3)` | `font-size` |
| `--c-date-picker-timepicker-title-height` | `var(--c-size-10)` | `height`, `line-height` |
| `--c-date-picker-today-dot-offset` | `var(--c-spacing-1)` | `bottom`, `margin-left` |
| `--c-date-picker-today-dot-size` | `var(--c-spacing-2)` | `height`, `width` |
| `--c-date-picker-transition-duration-1` | `var(--c-transition-duration-1)` | `transition` |
| `--c-date-picker-transition-timing-function-linear` | `var(--c-transition-timing-function-linear)` | `transition` |
| `--c-date-picker-week-list-item-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-date-picker-week-list-item-height` | `var(--c-size-8)` | `height`, `line-height` |
| `--c-date-picker-week-popover-width` | `calc(var(--c-date-picker-panel-week-width) + 2px)` | `flex`, `width` |
| `--c-date-picker-week-range-popover-width` | `calc(var(--c-date-picker-panel-week-width) * 2 + 2px)` | `flex`, `width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-date-picker-actions-padding: 8px 12px;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
