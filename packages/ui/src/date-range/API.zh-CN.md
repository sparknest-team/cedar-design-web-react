## DateRange API

从 `@cedar-design/ui-react/date-range` 导入 `DateRange`、`DateRangePicker` 及其属性与实例类型，从 `@cedar-design/ui-react/date-range/style` 导入组件样式。

启用 `showTime` 后，日历视图的底部按钮在 `part` 模式显示起止时间，在 `endpoint` 模式显示当前端点的时间；无可显示的时间时按钮显示「选择时间」。进入时间视图后，底部按钮显示对应的日期，点击可保留选值并返回日历。底部时间默认使用 `HH:mm:ss`（独立于日期字段的 `format`），可通过 `timePickerProps.format` 同时控制时间列、端点时间标题和底部时间格式（如 `'hh:mm A'` 显示 12 小时制并隐藏秒列，编辑分钟时仍保留模型中已有的秒）。`timePickerProps.defaultValue` 为尚未选值的端点提供初始时刻，传单个值时作用于两端，传数组时按开始、结束顺序分配，已有选值优先。

字段只要传入 `value` 属性就进入受控模式，即使传入的是 `undefined`；非受控用法省略 `value` 并设置 `defaultValue`。无论使用系统本地时区还是指定的 `timeZone`，`Date` 或时间戳端点在同一个重复小时内选择其他时间时都会保留端点的原时区偏移；在日历上更改日期时，选中的时分秒和毫秒保持原样，重新选择同一天也会保留原来选中的重复当地时间。

### DateRange 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `DateSelection` | - | 受控日期范围值（传入属性即进入受控模式，包括 `undefined`）。 |
| `defaultValue` | `DateSelection` | - | 非受控初始日期范围值。 |
| `type` | `'date' \| 'year' \| 'quarter' \| 'month' \| 'week'` | `'date'` | 日历范围的选择粒度。 |
| `showTime` | `boolean` | `false` | 是否同时选择具体起止时刻。 |
| `rangeGrouping` | `'part' \| 'endpoint'` | `'part'` | 按日期与时间分区（`'part'`）或按开始与结束端点（`'endpoint'`）组织范围选择。 |
| `exchangeTime` | `boolean` | - | 起止日期自动交换顺序时是否连同时刻一并交换。 |
| `format` | `string \| ((date: Date) => string)` | - | 配置显示与手输解析格式。 |
| `valueFormat` | `string` | - | 模型序列化输出格式。 |
| `timeZone` | `string` | - | 指定 IANA 时区。编辑一个端点时，另一个未修改的 `Date` 或时间戳会保留其实际时刻、毫秒及夏令时结束时重复出现的当地时间偏移。 |
| `min` | `DateValue` | - | 可选的最小日期或时刻下界。 |
| `max` | `DateValue` | - | 可选的最大日期或时刻上界。 |
| `disabledDate` | `(date: Date, side: DateSide) => boolean` | - | 限制可选日期，回调接收候选日期与当前端点（`'start'` 或 `'end'`）。 |
| `disabledTime` | `(date: Date, side: DateSide) => DateDisabledTime` | - | 限制可选时分秒，回调接收候选日期与当前端点。 |
| `timePickerProps` | `DateTimePickerOptions` | `{}` | 时间选择配置（含 `format`、`defaultValue`、`step`、`use12Hours`、`hideDisabledOptions`）。 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 编辑模式，支持直输浮层或点击/双击打开延迟弹层编辑。 |
| `open` | `boolean` | - | 受控控制编辑层的展开状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始展开状态。 |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | 配置点击整个字段或仅点击图标打开面板。 |
| `inputEditable` | `boolean` | `true` | 直输模式下是否允许在起止输入框内手输文本。 |
| `popupContainer` | `PopupContainer` | - | 在字段上设置浮层挂载容器；顶层配置优先，传 `false` 时在原位挂载。 |
| `popupProps` | `DateRangePopupOptions` | `{}` | 直输模式下弹层的外观与定位配置（打开状态和回调设置在字段顶层）。矮屏视口下直输弹层会自动滚动面板主体并保持底部操作按钮可见。 |
| `dateRangePickerProps` | `DateRangePickerOptions` | `{}` | 配置内嵌范围面板的展示属性；模型、规则、事件、`rangeGrouping` 和 `showNowButton` 请直接设置在 `DateRange` 顶层。 |
| `disabled` | `boolean \| readonly boolean[]` | - | 整体或按 `[开始端, 结束端]` 禁用编辑。直输模式下，原生 `fieldset` 禁用时会关闭日历并丢弃日历或文本草稿；首个 `legend` 内的控件遵循原生例外。 |
| `readOnly` | `boolean` | - | 启用只读状态。 |
| `readPretty` | `boolean` | - | 切换为格式化的纯阅读态展示内容。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | 字段及延迟编辑触发入口的尺寸。 |
| `variant` | `'filled' \| 'outline' \| 'standard'` | - | 直输字段外观变体。 |
| `hint` | `boolean` | - | 直输字段是否启用浮动提示。 |
| `line` | `boolean` | `true` | 直输字段是否显示底部聚焦线。 |
| `error` | `boolean` | - | 直输字段是否显示错误状态外观。 |
| `textColor` | `string` | - | 自定义字段文本颜色。 |
| `focusColor` | `string` | - | 自定义聚焦态颜色。 |
| `blurColor` | `string` | - | 自定义未聚焦态颜色。 |
| `loading` | `boolean` | `false` | 显示加载反馈，期间编辑入口仍可打开。 |
| `loadingMode` | `'default' \| 'line'` | `'default'` | 加载指示样式。 |
| `placeholder` | `string \| readonly string[]` | - | 统一占位文本或 `[开始占位, 结束占位]` 数组。 |
| `separator` | `string` | `' ~ '` | 起止日期值之间的文本分隔符。 |
| `clearable` | `boolean` | `true` | 是否启用清空按钮。 |
| `emptyValue` | `DateSelection \| (() => DateSelection)` | - | 配置清空时写入的值。直输字段清空时，若空值工厂同步替换受控值、锁定端点或卸载字段，本次清空会取消。 |
| `emptyValues` | `readonly unknown[]` | - | 配置哪些传入值判定为空值。 |
| `emptyText` | `string` | `'-'` | 阅读态下空值的回退文本。 |
| `beforeCommit` | `CommitGuard<DateSelection>` | - | 守卫显式保存，接收 `{ value, previousValue }`、完成回调 `done` 及带取消信号 `signal` 的上下文。 |
| `disableConfirm` | `boolean` | `false` | 有效范围选齐后是否跳过确认按钮立即提交。 |
| `pickerValue` | `DateSelection` | - | 受控日历面板视口日期。 |
| `defaultPickerValue` | `DateSelection` | - | 非受控初始日历视口日期。 |
| `shortcuts` | `readonly DateShortcut[]` | `[]` | 快捷日期范围列表。 |
| `shortcutsPosition` | `'left' \| 'bottom' \| 'right'` | `'bottom'` | 快捷栏摆放方位。 |
| `previewShortcut` | `boolean` | `true` | 是否在悬停或聚焦快捷项时预览范围。 |
| `dayStartOfWeek` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` | 一周首日（`0` 为周日）。 |
| `showCurrent` | `boolean` | `true` | 是否在网格中标记今天。 |
| `abbreviation` | `boolean` | `true` | 星期标题是否使用缩写。 |

### DateRange 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderSeparator` | `() => ReactNode` | 自定义起止输入端之间的分隔节点，覆盖纯文本 `separator`。 |
| `renderTrigger` | `(scope: DateTriggerScope) => ReactNode` | 自定义替换触发按钮，接收 `{ value, text, open, buttonProps }` 并透传 `buttonProps`。 |
| `renderSelected` | `() => ReactNode` | 自定义已选范围值展示内容。 |
| `renderSuffixIcon` | `(scope: DateSuffixIconScope) => ReactNode` | 自定义右侧展开图标，接收 `{ focus, popupOpen }`。 |
| `renderClearIcon` | `(scope: ClearIconScope) => ReactNode` | 自定义清空图标按钮。 |
| `renderRead` | `(scope: { value: DateSelection; text: string }) => ReactNode` | 自定义阅读态（`readPretty`）展示内容。 |
| `prefix` | `ReactNode` | 直输字段前缀节点。 |
| `suffix` | `ReactNode` | 直输字段后缀节点。 |
| `dateRender` | `(scope: { date: Date; type?: 'start' \| 'end' }) => ReactNode` | 自定义日历日期单元格内容。 |
| `renderExtra` | `() => ReactNode` | 自定义日历面板附加底部内容。 |
| `actions` | `(scope: DateActionScope) => ReactNode` | 自定义日历面板底部操作按钮区。 |

### DateRange 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | 已提交的范围值更新时触发，用于回写受控 `value`。 |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | 草稿选择更新时触发。取消弹层编辑后，随后到达的旧日期选择、快捷项和日历翻页事件会被丢弃；提交手输值时若在 `onSelect` 中同步替换受控值或卸载字段，旧草稿不会继续提交。关闭编辑器或禁用原生 `fieldset` 时，也会忽略待处理的端点切换和日期/时间视图切换。 |
| `onChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | 已提交的范围值实际发生变化时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 通知展开或关闭编辑层的请求。 |
| `onClear` | `() => void` | 点击清空按钮完成清除时触发。 |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | 日历翻页时先报告拟显示的视口日期。 |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | 日历翻页时报告视口日期对象与显示文本。 |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | 成功选择某个范围快捷项时触发。 |
| `onFocus` | `(event: FocusEvent<HTMLElement>) => void` | 字段获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLElement>) => void` | 字段失去焦点时触发。 |
| `onClick` | `(event: MouseEvent<HTMLElement>) => void` | 字段发生点击时触发。 |

### DateRange 实例方法

通过 `ref`（类型 `DateRangeInstance`）调用以下焦点方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦范围字段；传入 `0` 聚焦开始端，传入 `1` 聚焦结束端。 |
| `blur` | `() => void` | 使范围字段失去焦点。 |

### DateRangePicker 属性

可通过 `DateRangePicker` 或 `DateRange.Picker` 独立使用日期范围面板。日历网格支持方向键跳过禁用日期移动焦点，`Home` 与 `End` 在当前行内移动焦点；移动焦点不会改变已选范围。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `DateSelection` | - | 受控日期范围值。 |
| `defaultValue` | `DateSelection` | - | 非受控初始日期范围值。 |
| `disableConfirm` | `boolean` | `true` | 启用后有效范围选择立即提交；设为 `false` 需显式点击确认。若选择回调同步替换受控值或切换到显式确认，原提议不会立即提交。 |
| `type` | `'date' \| 'year' \| 'quarter' \| 'month' \| 'week'` | `'date'` | 范围选择粒度。 |
| `showTime` | `boolean` | `false` | 是否启用时间选择；连续编辑时间列时，后一次选择按最新草稿和禁用规则重新计算。 |
| `rangeGrouping` | `'part' \| 'endpoint'` | `'part'` | 按日期与时间分区或按起止端点组织面板布局。 |
| `exchangeTime` | `boolean` | - | 起止日期交换顺序时是否同步交换各自时刻。 |
| `format` | `string \| ((date: Date) => string)` | - | 日期显示格式配置。 |
| `valueFormat` | `string` | - | 模型序列化输出格式。 |
| `timeZone` | `string` | - | IANA 时区标识；编辑一个端点时，另一个未修改的 `Date` 或时间戳保留实际时刻、毫秒及重复当地时间偏移。 |
| `min` | `DateValue` | - | 最小可选日期或时刻。 |
| `max` | `DateValue` | - | 最大可选日期或时刻。 |
| `disabledDate` | `(date: Date, side: DateSide) => boolean` | - | 禁用特定日期，接收候选日期与当前端点。 |
| `disabledTime` | `(date: Date, side: DateSide) => DateDisabledTime` | - | 禁用特定时刻，接收候选日期与当前端点。 |
| `timePickerProps` | `DateTimePickerOptions` | - | 时间列格式、默认时刻（单个值或 `[开始, 结束]` 数组）与步长配置。 |
| `pickerValue` | `DateSelection` | - | 受控日历面板视口；受控视口由调用方传入的值决定。 |
| `defaultPickerValue` | `DateSelection` | - | 非受控初始日历视口；非受控模式下，连续点击导航箭头会逐次同步移动左右两个面板。 |
| `shortcuts` | `readonly DateShortcut[]` | `[]` | 快捷日期范围列表；若快捷项工厂回调在执行期间同步替换了受控 `value`，该回调返回的范围会被丢弃。 |
| `shortcutsPosition` | `'left' \| 'bottom' \| 'right'` | `'bottom'` | 快捷栏位置。 |
| `previewShortcut` | `boolean` | `true` | 是否开启快捷项悬停/聚焦预览。 |
| `dayStartOfWeek` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` | 一周首日（`0` 为周日）。 |
| `showCurrent` | `boolean` | `true` | 是否在日历网格中标记今天。 |
| `abbreviation` | `boolean` | `true` | 星期表头是否使用短名称。 |
| `disabled` | `boolean \| readonly boolean[]` | `false` | 整体或按端点禁用面板。 |
| `readonly` | `boolean` | `false` | 是否将面板设为只读。 |
| `emptyValue` | `DateSelection \| (() => DateSelection)` | - | 空值回退配置。 |

### DateRangePicker 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `dateRender` | `(scope: { date: Date; type?: 'start' \| 'end' }) => ReactNode` | 自定义日期单元格内容。 |
| `renderExtra` | `() => ReactNode` | 自定义面板底部附加内容。 |
| `actions` | `(scope: DateActionScope) => ReactNode` | 自定义面板操作按钮区域。 |

### DateRangePicker 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | 范围提交后的模型更新回调。 |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | 草稿范围选择变化时触发。 |
| `onChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | 已提交的范围值发生变化时触发。 |
| `onConfirm` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | 显式确认提交有效范围时触发。 |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | 翻页导航时先报告拟显示的视口日期。 |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | 翻页导航时提供视口日期对象与显示文本。 |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | 成功选择某个范围快捷项时触发。 |

### DateRangePicker 实例引用

`ref`（类型 `DateRangePickerInstance`，即 `HTMLDivElement`）指向独立范围日历面板根 `div` 元素。
