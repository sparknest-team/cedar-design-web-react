表单时间范围字段（带触发器与弹层），内部使用 `TimeRangePicker`。

纯面板请使用 [`TimeRangePicker`](#time-range-picker)（默认无触发器）。

## 基础示例

### 基本用法

<demo src="./__demos__/TimeRangeExample.zh-CN.tsx"></demo>

### 范围分组

`endpoint` 每次编辑选中的一端，`part` 将起止时间列并排显示。范围值始终保持 `[开始, 结束]`，LTR/RTL 切换只调整布局，不交换端点或修改跨日语义。

<demo src="./__demos__/TimeRangeGrouping.zh-CN.tsx"></demo>

## 外观与展示

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="./__demos__/Appearance.zh-CN.tsx"></demo>

### 尺寸

<demo src="./__demos__/TimeRangeSizes.zh-CN.tsx"></demo>

### 字段外壳与配置边界

`hint` 控制浮动提示（默认 `false`），存在外置 Form 标签时不启用。`status` 未设置时继承 `FormItem` / `Form`，显式 `'default'` 可覆盖继承状态。`separator` 默认 `' ~ '`，允许空字符串。`variant` 默认 `'outline'`，可指定 `'filled'` 或 `'standard'`。值、格式、步长、边界、禁用规则和状态统一设置在字段顶层，`timeRangePickerProps` 与 `popupProps` 仅用于面板和浮层的展示配置。

<demo src="./__demos__/FieldAppearance.zh-CN.tsx"></demo>

### 范围格式与十二小时制

未设置 `format` 时默认 `'HH:mm:ss'`；开启 `use12Hours` 后默认 `'hh:mm:ss a'`。显式 `format` 决定字符串值的解析和输出格式，`use12Hours` 也可独立控制面板小时列。使用方括号包裹固定文字（例如 `[Time] HH:mm`），固定文字不参与时间列识别。

<demo src="./__demos__/TimeRangeFormats.zh-CN.tsx"></demo>

### 自定义占位

<demo src="./__demos__/TimeRangePlaceholders.zh-CN.tsx"></demo>

### 次日标记

结束时间早于开始时间时，开启 `showNextDay` 会在字段与面板结束侧显示「次日」并允许提交；关闭时倒序范围不能提交，起止端点始终不自动交换。

<demo src="./__demos__/OvernightRange.zh-CN.tsx"></demo>

## 值模型与选择规则

### 模型类型与固定文字

字符串按 `format` 严格解析，`Date` 和毫秒时间戳按本地时间反显；确认提交的值始终为格式化字符串数组。

<demo src="./__demos__/FormatModel.zh-CN.tsx"></demo>

### 独立步长示例

小时候选以 0 点为起点，十二小时制只改变面板显示；显式 `'HH:mm:ss'` 仍决定提交的模型格式。

<demo src="./__demos__/TimeRangeSteps.zh-CN.tsx"></demo>

### 时间上下限

`min` / `max` 固定使用 24 小时制 `'HH:mm'` 或 `'HH:mm:ss'`，包含端点。范围两端分别校验，动态修改边界不会改写已提交模型，但越界草稿无法确认。隐藏禁用项可开启 `hideDisabledOptions`。

<demo src="./__demos__/TimeBounds.zh-CN.tsx"></demo>

## 输入与状态控制

### 交互状态对比

在同一实例上切换 `disabled` 与 `readOnly`，比较可编辑性和交互反馈。通过 `editMode`（`'direct' | 'click' | 'dblclick'`）配置编辑方式，通过 `readPretty` 切换独立阅读展示，通过 `beforeCommit` 守卫延迟编辑保存。

<demo src="./__demos__/TimeRangeStateLab.zh-CN.tsx"></demo>

### 手输与面板选择

`inputEditable` 默认为 `true`。回车或失焦提交，Esc 撤销；格式、步长、边界和禁用规则与面板一致，范围两端之间移动焦点不会提前提交。

<demo src="./__demos__/TimeRangeTextEntry.zh-CN.tsx"></demo>

### 默认值与受控值

`defaultValue` 初始化非受控值；显式传入 `value` 后以父组件受控值为准。受控 `open` 通过 `onOpenChange` 请求展开或关闭，父组件拒绝关闭时重复确认同一草稿不会重复提交。

<demo src="./__demos__/TimeRangeDefaultState.zh-CN.tsx"></demo>

### 选择与提交

`onSelect(value, dates)` 记录草稿选择，`onValueChange` / `onChange(value, dates)` 记录确认提交；清空默认提交 `undefined` 并触发 `onClear`。外部直接替换 `value` 会重置草稿，不触发 `onSelect` 或 `onChange`。

<demo src="./__demos__/SelectionEvents.zh-CN.tsx"></demo>

### 复制与编辑

`openTriggerTarget="icon"` 时，输入区可用于编辑或复制文本，只有右侧触发图标响应点击展开面板；关闭 `inputEditable` 后已有文本仍可复制。

<demo src="./__demos__/OpenTriggerTarget.zh-CN.tsx"></demo>

## TimeRangePicker {#time-range-picker}

### 基础示例

#### 基本用法

<demo src="./__demos__/TimeRangePickerExample.zh-CN.tsx"></demo>

### 范围分组

`endpoint` 每次编辑选中的一端，`part` 将起止时间列并排显示。

<demo src="./__demos__/TimeRangePickerGrouping.zh-CN.tsx"></demo>

### 格式与展示

#### 定制格式

<demo src="./__demos__/TimeRangePickerFormat.zh-CN.tsx"></demo>

#### 十二小时制

<demo src="./__demos__/TimeRangePickerTwelveHours.zh-CN.tsx"></demo>

### 选择规则与交互

#### 禁用部分时间

<demo src="./__demos__/TimeRangePickerDisabledParts.zh-CN.tsx"></demo>

#### 定制步长

<demo src="./__demos__/TimeRangePickerStep.zh-CN.tsx"></demo>

#### 跳过确认

<demo src="./__demos__/TimeRangePickerNoConfirm.zh-CN.tsx"></demo>

#### 次日标记

结束早于开始时显示「次日」，并保留起止端点顺序。

<demo src="./__demos__/TimeRangePickerNextDay.zh-CN.tsx"></demo>

#### 纯面板确认与禁用选项

纯面板默认确认后提交：选择时仅触发 `onSelect`，确认后才通过 `onValueChange` / `onChange` 更新值并触发 `onConfirm`；开启 `disableConfirm` 后有效选择立即提交。开启 `hideDisabledOptions` 可隐藏禁用时间项。

<demo src="./__demos__/TimeRangePanelBehavior.zh-CN.tsx"></demo>
