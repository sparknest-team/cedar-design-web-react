## Date API

从 `@cedar-design/ui-react/date` 导入 `Date`、`DatePicker` 及其属性与实例类型，从 `@cedar-design/ui-react/date/style` 导入组件样式。

字段只要传入 `value` 属性就进入受控模式，即使传入的是 `undefined`；非受控用法请省略 `value` 并设置 `defaultValue`。在日历上更改日期时，已选中的时分秒和毫秒会保持原样；模型为 `Date` 或时间戳时，重新选择同一天也会保留原来选中的重复当地时间。

### Date 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `DateSelection` | - | 受控日期值（传入属性即进入受控模式，包括 `undefined`）。 |
| `defaultValue` | `DateSelection` | - | 非受控初始日期值。 |
| `type` | `'date' \| 'year' \| 'quarter' \| 'month' \| 'week'` | `'date'` | 日历的选择粒度。 |
| `showTime` | `boolean` | `false` | 是否同时选择具体时刻。 |
| `multiple` | `boolean` | `false` | 是否启用多日期选择模式。 |
| `format` | `string \| ((date: Date) => string)` | - | 配置字段显示与手输解析格式。 |
| `valueFormat` | `string` | - | 模型序列化输出格式字符串。 |
| `timeZone` | `string` | - | 指定 IANA 时区。`Date` 对象和时间戳代表确定的时刻，字符串按指定时区的当地时间解释；夏令时跳过的不存在时间会被拒绝，重复时间的字符串取第一次出现。 |
| `min` | `DateValue`（`Date \| string \| number`） | - | 可选的最小日期或时刻下界。 |
| `max` | `DateValue`（`Date \| string \| number`） | - | 可选的最大日期或时刻上界。 |
| `disabledDate` | `(date: Date, side: DateSide) => boolean` | - | 判断日期是否禁用的回调，接收当前日期与端点标识。 |
| `disabledTime` | `(date: Date, side: DateSide) => DateDisabledTime` | - | 限制指定日期下可选时分秒的回调，接收当前日期与端点标识。 |
| `timePickerProps` | `DateTimePickerOptions` | `{}` | 时间列配置（如 `format`、`defaultValue`、`step`、`use12Hours`、`hideDisabledOptions`）。 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 编辑模式，支持直输锚定浮层或点击/双击打开延迟编辑器。 |
| `open` | `boolean` | - | 受控控制日历浮层或编辑层的展开状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始展开状态。 |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | 配置点击整个字段或仅点击右侧图标打开面板。 |
| `inputEditable` | `boolean` | `true` | 直输模式下输入框是否允许手动键入日期文本。 |
| `popupContainer` | `PopupContainer` | - | 在字段上设置浮层挂载容器；顶层挂载配置优先于 `popupProps.popupContainer`，传 `false` 时原地挂载。 |
| `popupProps` | `DatePopupOptions` | `{}` | 直输模式下弹层的外观和定位配置（可用 `DatePopupOptions` 做类型检查；打开状态与回调请直接设置在字段上）。矮屏视口下直输弹层会自动滚动面板主体并保持底部操作按钮可见。 |
| `datePickerProps` | `DatePickerOptions` | `{}` | 配置内嵌日历面板的展示项；值模型、校验规则和事件回调均在字段顶层设置。 |
| `disabled` | `boolean` | - | 禁用编辑。原生 `fieldset` 禁用时，延迟编辑层会关闭并丢弃草稿（仅通过图标打开的模式会隐藏编辑按钮并保留可读的日期摘要）；直输模式下会关闭日历并丢弃日历或文本草稿。首个 `legend` 内的控件遵循原生例外。 |
| `readOnly` | `boolean` | - | 设为只读状态，禁止修改。 |
| `readPretty` | `boolean` | - | 切换为格式化后的纯阅读态展示内容。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | 控件尺寸，同时应用于直输字段和延迟编辑触发入口。 |
| `variant` | `'filled' \| 'outline' \| 'standard'` | - | 直输字段外观变体。 |
| `hint` | `boolean` | - | 直输字段是否启用浮动占位提示。 |
| `line` | `boolean` | `true` | 直输字段是否显示底部聚焦边线。 |
| `error` | `boolean` | - | 直输字段是否显示错误状态外观。 |
| `textColor` | `string` | - | 自定义字段文字颜色。 |
| `focusColor` | `string` | - | 自定义聚焦态颜色。 |
| `blurColor` | `string` | - | 自定义未聚焦态颜色。 |
| `loading` | `boolean` | `false` | 显示加载反馈，期间编辑入口仍可打开。 |
| `loadingMode` | `'default' \| 'line'` | `'default'` | 加载指示样式。 |
| `placeholder` | `string` | - | 未选值时的占位文本。 |
| `separator` | `string` | `', '` | 多选日期展示文本的分隔符。 |
| `clearable` | `boolean` | `true` | 是否启用清空按钮。 |
| `emptyValue` | `DateSelection \| (() => DateSelection)` | - | 配置清空时写入的目标值。直输字段清空时，若空值工厂函数同步替换受控值、锁定端点或卸载字段，本次清空会取消。 |
| `emptyValues` | `readonly unknown[]` | - | 配置哪些传入值会被判定为空值。 |
| `emptyText` | `string` | `'-'` | 阅读态下空值的占位文本。 |
| `beforeCommit` | `CommitGuard<DateSelection>` | - | 守卫显式保存操作；回调接收 `{ value, previousValue }`、完成回调 `done` 以及带取消信号 `signal` 的上下文。 |
| `disableConfirm` | `boolean` | `false` | 内嵌面板是否在有效选择后跳过确认直接提交。 |
| `pickerValue` | `DateSelection` | - | 受控日历面板当前浏览视口日期。 |
| `defaultPickerValue` | `DateSelection` | - | 非受控初始日历视口日期。 |
| `shortcuts` | `readonly DateShortcut[]` | `[]` | 快捷日期选项列表。 |
| `shortcutsPosition` | `'left' \| 'bottom' \| 'right'` | `'bottom'` | 快捷项栏在面板中的位置。 |
| `previewShortcut` | `boolean` | `true` | 悬停或聚焦快捷项时是否在面板中预览对应日期。 |
| `dayStartOfWeek` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` | 一周起始日（`0` 为周日，`1` 为周一）。 |
| `showCurrent` | `boolean` | `true` | 是否在日历中高亮标记当天。 |
| `showNowButton` | `boolean` | `true` | 面板底部操作区是否显示“此刻/今天”快捷按钮。 |
| `abbreviation` | `boolean` | `true` | 星期表头是否使用缩写文案。 |

### Date 渲染属性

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

### Date 事件回调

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

### Date 实例方法

通过 `ref`（类型 `DateInstance`）调用以下焦点方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦字段（范围场景下 `0` 对应开始端，`1` 对应结束端）。 |
| `blur` | `() => void` | 使当前字段失去焦点。 |

### DatePicker 属性

可通过 `DatePicker` 或 `Date.Picker` 独立使用日历面板。日历网格支持方向键跳过禁用日期移动焦点，`Home` 与 `End` 在当前行内移动焦点；仅移动焦点不会改变已选日期。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `DateSelection` | - | 受控选中日期值。 |
| `defaultValue` | `DateSelection` | - | 非受控初始日期值。 |
| `disableConfirm` | `boolean` | `true` | 启用后有效选择会立即提交；设为 `false` 时需显式点击确认提交。若选择回调同步替换受控值或切换到显式确认，原提议不会立即提交。 |
| `type` | `'date' \| 'year' \| 'quarter' \| 'month' \| 'week'` | `'date'` | 日历面板的选择粒度。 |
| `showTime` | `boolean` | `false` | 是否启用时间滚轮列选择具体时刻；连续编辑时间列时，后一次选择基于最新草稿并重新检查禁用时刻。 |
| `multiple` | `boolean` | `false` | 是否允许选择多个日期。 |
| `format` | `string \| ((date: Date) => string)` | - | 日期格式化配置。 |
| `valueFormat` | `string` | - | 模型序列化格式。 |
| `timeZone` | `string` | - | IANA 时区标识；`Date` 对象和时间戳代表确定时刻，字符串按该时区当地时间解析，跳过的不存在时间被拒绝，重复时间取第一次。 |
| `min` | `DateValue` | - | 最小可选日期或时刻。 |
| `max` | `DateValue` | - | 最大可选日期或时刻。 |
| `disabledDate` | `(date: Date, side: DateSide) => boolean` | - | 禁用特定日期，接收当前日期与端点。 |
| `disabledTime` | `(date: Date, side: DateSide) => DateDisabledTime` | - | 禁用特定时分秒，接收当前日期与端点。 |
| `timePickerProps` | `DateTimePickerOptions` | - | 配置时间列：通过 `timePickerProps.format` 选择时间列与时钟格式（如 `'hh:mm A'` 启用 12 小时制并隐藏秒列，仅编辑分钟时仍保留模型中原有的秒）；通过 `timePickerProps.defaultValue` 在 `showTime` 下为空面板提供初始时刻（字符串按 `timePickerProps.format` 解析，打开面板不改写模型，首次选日期时采用该时刻）。 |
| `pickerValue` | `DateSelection` | - | 受控控制当前展示的日历视口页面。 |
| `defaultPickerValue` | `DateSelection` | - | 非受控初始日历视口页面；非受控模式下每次点击翻页箭头都会从最新视口继续前进。 |
| `shortcuts` | `readonly DateShortcut[]` | `[]` | 面板快捷日期项列表。 |
| `shortcutsPosition` | `'left' \| 'bottom' \| 'right'` | `'bottom'` | 快捷日期栏摆放方位。 |
| `previewShortcut` | `boolean` | `true` | 是否在悬停或聚焦快捷项时预览目标日期。 |
| `dayStartOfWeek` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` | 一周首日（`0` 为周日）。 |
| `showCurrent` | `boolean` | `true` | 是否在网格中标记今天。 |
| `showNowButton` | `boolean` | `true` | 是否显示“此刻/今天”操作按钮。 |
| `abbreviation` | `boolean` | `true` | 星期标题是否使用短名称。 |
| `disabled` | `boolean \| readonly boolean[]` | `false` | 是否禁用面板交互。 |
| `readonly` | `boolean` | `false` | 是否将面板设为只读。 |
| `emptyValue` | `DateSelection \| (() => DateSelection)` | - | 空值回退配置。 |

### DatePicker 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `dateRender` | `(scope: { date: Date; type?: 'start' \| 'end' }) => ReactNode` | 自定义日期单元格渲染内容。 |
| `renderExtra` | `() => ReactNode` | 自定义面板底部附加说明或扩展内容。 |
| `actions` | `(scope: DateActionScope) => ReactNode` | 自定义面板底部操作区内容。 |

### DatePicker 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | 选择确认提交后触发的模型更新回调。 |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | 草稿选择更新时触发；在 `onSelect` 内同步卸载选择器会取消本次尚未提交的选择。 |
| `onChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | 已提交值发生实际变化时触发。 |
| `onConfirm` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | 点击确认按钮成功提交有效选择时触发。 |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | 翻页导航时先报告拟显示的视口日期值。 |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload['dates'], texts: DateEventPayload['texts']) => void` | 翻页导航时报告视口日期对象与显示文本。 |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | 成功激活某个快捷项时触发。 |

### DatePicker 实例引用

`ref`（类型 `DatePickerInstance`，即 `HTMLDivElement`）指向独立日历面板根 `div` 元素。

### 默认属性配置方法

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `Date.setPropsDefaults` | `(defaults: Partial<DateProps>) => void` | 配置 `Date` 字段及其内嵌日历的全局默认属性（例如 `defaultPickerValue`、`showNowButton`）；直接传给组件实例的属性优先。 |
| `DatePicker.setPropsDefaults` | `(defaults: Partial<DatePickerProps>) => void` | 配置独立 `DatePicker` 日历面板的全局默认属性。 |
