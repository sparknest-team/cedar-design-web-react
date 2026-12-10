## TimeRange API

从 `@cedar-design/ui-react/time-range` 导入 `TimeRange`、`TimeRangePicker`、`TimeRangeProps`、`TimeRangePickerProps`、`TimeRangeInstance`、`TimeRangePickerInstance`、`TimeRangeModelValue` 等类型，从 `@cedar-design/ui-react/time-range/style` 导入组件样式。

字段只要显式传入 `value` 属性就进入受控模式，即使传入的值是 `undefined`。非受控用法请省略 `value` 并设置 `defaultValue`。在较矮的视口上时间面板内部可滚动，底部操作按钮保持可见。

### TimeRange 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `TimeRangeModelValue` | `-` | 受控时间范围值（`(TimeValue \| undefined)[] \| null \| undefined`）；只要传入该属性即启用受控模式。 |
| `defaultValue` | `(TimeValue \| undefined)[]` | `-` | 非受控模式下的初始起止时间数组。 |
| `placeholder` | `string \| readonly string[]` | `-` | 起止输入框占位文本，支持传入统一字符串或二元数组。 |
| `separator` | `string` | `' ~ '` | 起止时间值之间的分隔文本。 |
| `rangeGrouping` | `'part' \| 'endpoint'` | `'part'` | 按时间单位分区（`part`）或按起止端点（`endpoint`）组织范围选择布局。 |
| `showNextDay` | `boolean` | `false` | 结束时间早于开始时间的跨日时间段是否显示次日标记。 |
| `format` | `string` | `'HH:mm:ss'` | 时间展示与输出格式（开启 `use12Hours` 时默认 `'hh:mm:ss a'`）。 |
| `defaultFormat` | `string` | `-` | 未指定 `format` 时的备用时间格式。 |
| `use12Hours` | `boolean` | `false` | 是否启用十二小时制展示。 |
| `step` | `TimeStep` | `-` | 配置时、分、秒的递增步长（`{ hour?: number; minute?: number; second?: number }`）。 |
| `min` | `string` | `-` | 包含端点的最小可选时间下限。 |
| `max` | `string` | `-` | 包含端点的最大可选时间上限。 |
| `disabledHours` | `() => number[]` | `-` | 返回禁用的小时列表（按 24 小时制计算）。 |
| `disabledMinutes` | `(hour?: number) => number[]` | `-` | 返回指定小时下禁用的分钟列表。 |
| `disabledSeconds` | `(hour?: number, minute?: number) => number[]` | `-` | 返回指定小时与分钟下禁用的秒列表。 |
| `hideDisabledOptions` | `boolean` | `false` | 是否在滚动列中隐藏被禁用的时间选项。 |
| `disableConfirm` | `boolean` | `false` | 启用后有效范围选择会立即提交；设为 `false` 时需显式确认。 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 编辑模式：`direct` 为直输带下拉面板，`click` 或 `dblclick` 为延迟弹层编辑。 |
| `open` | `boolean` | `-` | 时间弹层或编辑层的受控展开状态。 |
| `defaultOpen` | `boolean` | `false` | 时间弹层或编辑层的非受控初始展开状态。 |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | 配置点击整个字段或仅点击右侧图标时打开面板。 |
| `inputEditable` | `boolean` | `true` | 直输模式下是否允许在起止输入框内手输。 |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | 顶层弹层挂载容器配置（优先级高于 `popupProps`），传 `false` 时在原位挂载。 |
| `popupProps` | `TimePopupPresentationProps<Partial<TriggerProps>>` | `-` | 直输模式下的下拉弹层展示属性，可设置弹层外观并接收 `onOpen`、`onClose` 通知；打开状态和 `onOpenChange` 统一设置在字段顶层。 |
| `timeRangePickerProps` | `TimePanelPresentationProps<TimeRangePickerProps>` | `-` | 配置内嵌范围时间面板的展示属性；数据模型、约束规则和事件统一由 `TimeRange` 字段提供。 |
| `disabled` | `boolean` | `false` | 是否禁用字段。直输模式下，外层原生 `fieldset` 禁用时会关闭时间面板并丢弃未提交的草稿；首个 `legend` 内的控件遵循原生例外。 |
| `readOnly` | `boolean` | `false` | 是否启用只读模式。直输模式下，只读输入框仍可聚焦，聚焦或点击均保留面板原有的活动端点。 |
| `readPretty` | `boolean` | `false` | 是否切换为格式化的纯阅读展示内容。 |
| `emptyText` | `string` | `'-'` | 阅读态或延迟编辑入口在空值时显示的占位文案。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 控件尺寸，同时应用于直输字段和延迟编辑入口。 |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | 直输字段外观变体。 |
| `hint` | `boolean` | `false` | 直输字段是否启用浮动提示布局。 |
| `line` | `boolean` | `true` | 直输字段是否展示底边线。 |
| `error` | `boolean` | `false` | 直输字段是否显示错误态（未传时继承表单字段校验状态）。 |
| `loading` | `boolean` | `false` | 显示加载反馈，同时保持编辑入口可打开。 |
| `loadingMode` | `'default' \| 'line'` | `'default'` | 加载状态指示器样式模式。 |
| `textColor` | `string` | `-` | 自定义文本颜色。 |
| `focusColor` | `string` | `-` | 聚焦状态自定义高亮色。 |
| `blurColor` | `string` | `-` | 失焦状态自定义边框色。 |
| `clearable` | `boolean` | `true` | 是否启用清空入口。 |
| `emptyValue` | `TimeRangeModelValue \| (() => TimeRangeModelValue)` | `undefined` | 配置清空操作写入的值或工厂函数。直输模式下，若回调同步替换值、禁用字段或卸载组件，本次清空会被取消。 |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | 判定为空的传入值集合。 |
| `beforeCommit` | `(payload: { value: TimeRangeModelValue; previousValue: TimeRangeModelValue }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | `-` | 守卫延迟编辑的显式保存，接收包含 `value` 和 `previousValue` 的对象、完成回调 `done` 以及带取消信号 `signal` 的上下文。 |

### TimeRange 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 自定义触发器节点。 |
| `prefix` | `ReactNode` | 直输字段装饰框前缀内容。 |
| `suffix` | `ReactNode` | 直输字段装饰框后缀内容。 |
| `renderSeparator` | `() => ReactNode` | 自定义起止时间之间的分隔节点（覆盖 `separator`）。 |
| `renderSelected` | `() => ReactNode` | 自定义已选范围值的触发器展示内容。 |
| `renderSuffixIcon` | `(scope: { focus: boolean; popupOpen: boolean }) => ReactNode` | 自定义右侧触发图标。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮图标。 |
| `renderRead` | `(scope: { value: TimeRangeModelValue; text: string }) => ReactNode` | 自定义 `readPretty` 纯阅读态展示内容。 |
| `renderExtra` | `() => ReactNode` | 自定义时间范围面板底部附加内容。 |
| `renderActions` | `(scope: { value?: (TimeValue \| undefined)[]; canConfirm: boolean; confirm(): boolean }) => ReactNode` | 自定义时间范围面板底部操作区，可通过 `canConfirm` 控制确认按钮禁用状态。 |

### TimeRange 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: TimeRangeModelValue) => void` | 时间范围值提交更新时触发，接收独立拷贝的值数组，用于更新受控状态。 |
| `onChange` | `(value: TimeRangeModelValue, dates: (Date \| undefined)[] \| undefined) => void` | 已提交值发生变化时在 `onValueChange` 之后触发，同时提供两端对应的 `Date` 数组。 |
| `onSelect` | `(value: (string \| undefined)[], dates: (Date \| undefined)[]) => void` | 面板内草稿选择变更时触发；取消弹层编辑后，排队的时间选值会被丢弃。 |
| `onOpenChange` | `(open: boolean) => void` | 编辑层或下拉面板请求展开或关闭时触发。 |
| `onClear` | `() => void` | 执行清空操作时触发。直输模式下，若回调同步替换值、禁用字段或卸载组件，本次清空会被取消。 |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 点击字段容器时触发。 |
| `onFocus` | `(event: FocusEvent<HTMLDivElement>) => void` | 字段获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLDivElement>) => void` | 字段失去焦点时触发。 |

### TimeRange 实例方法

`TimeRange` 的 `ref`（类型 `TimeRangeInstance`）提供以下方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦指定范围端点：`0`（默认）对应开始端，`1` 对应结束端。延迟编辑模式下，`focus(index)` 会打开编辑器并聚焦该端的小时选项。 |
| `blur` | `() => void` | 移除字段内活动焦点并关闭已展开的时间面板。 |

### TimeRangePicker 属性

`TimeRangePicker` 为独立的时间范围滚轮选择面板组件。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `(TimeValue \| undefined)[]` | `-` | 受控起止时间数组；显式传入 `value` 属性即进入受控模式。 |
| `defaultValue` | `(TimeValue \| undefined)[]` | `-` | 非受控初始起止时间数组。 |
| `rangeGrouping` | `'part' \| 'endpoint'` | `'part'` | 按时间单位分区（`part`）或按起止端点（`endpoint`）组织范围选择。 |
| `showNextDay` | `boolean` | `false` | 跨日时间段是否显示次日标记。 |
| `format` | `string` | `'HH:mm:ss'` | 时间格式字符串（开启 `use12Hours` 时默认 `'hh:mm:ss a'`）。 |
| `defaultFormat` | `string` | `-` | 未指定 `format` 时的备用时间格式。 |
| `use12Hours` | `boolean` | `false` | 是否启用十二小时制。 |
| `step` | `TimeStep` | `-` | 时、分、秒步长配置。 |
| `min` | `string` | `-` | 包含端点的最小可选时间。 |
| `max` | `string` | `-` | 包含端点的最大可选时间。 |
| `disabledHours` | `() => number[]` | `-` | 返回禁用的小时列表。 |
| `disabledMinutes` | `(hour?: number) => number[]` | `-` | 返回禁用的分钟列表。 |
| `disabledSeconds` | `(hour?: number, minute?: number) => number[]` | `-` | 返回禁用的秒列表。 |
| `hideDisabledOptions` | `boolean` | `false` | 是否隐藏禁用的时间选项。 |
| `disableConfirm` | `boolean` | `false` | 启用后有效范围选择立即提交；设为 `false` 时需显式点击确认。 |
| `disabled` | `boolean` | `false` | 是否禁用面板交互。 |
| `readOnly` | `boolean` | `false` | 是否为只读面板。 |

### TimeRangePicker 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | 自定义面板底部附加内容。 |
| `renderActions` | `(scope: { value?: (TimeValue \| undefined)[]; canConfirm: boolean; confirm(): boolean }) => ReactNode` | 自定义面板底部操作区；通过 `canConfirm` 控制确认按钮的禁用状态。 |

### TimeRangePicker 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onSelect` | `(value: (string \| undefined)[], dates: (Date \| undefined)[]) => void` | 草稿选择变更时触发。同一次渲染前连续编辑多个时间列时，每次编辑都会基于最新草稿计算。 |
| `onValueChange` | `(value: string[]) => void` | 已提交的范围模型值发生变更时触发。 |
| `onChange` | `(value: string[], dates: Date[]) => void` | 已提交的范围模型值发生变更时在 `onValueChange` 之后触发。 |
| `onConfirm` | `(value: string[], dates: Date[]) => void` | 有效确认提交完成时触发。 |

### TimeRangePicker 实例引用

`TimeRangePicker` 的 `ref`（类型 `TimeRangePickerInstance`，即 `HTMLDivElement`）指向独立面板根容器元素。
