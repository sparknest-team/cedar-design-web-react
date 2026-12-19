## 基础示例

### 日期范围

用方向键浏览日期，按 Escape 关闭弹层。

<demo src="./__demos__/DateRangeExample.zh-CN.tsx"></demo>

### 日期时间范围

<demo src="./__demos__/DateRangeShowTime.zh-CN.tsx"></demo>

### 使用格式化的值

显示月日但需要区分年份时，把年份保留在 `valueFormat` 中。

<demo src="./__demos__/DateRangeStringValues.zh-CN.tsx"></demo>

### 月份范围

<demo src="./__demos__/DateRangeMonth.zh-CN.tsx"></demo>

### 年份范围

<demo src="./__demos__/DateRangeYear.zh-CN.tsx"></demo>

### 季度范围

<demo src="./__demos__/QuarterRange.zh-CN.tsx"></demo>

### 周范围

<demo src="./__demos__/DateRangeWeek.zh-CN.tsx"></demo>

## 范围分组与规则

### 范围分组

按起止端编辑时，可以单独调整一端。双日历反选时，`exchangeTime` 决定两端的时刻是否一起交换。

<demo src="./__demos__/DateRangeGrouping.zh-CN.tsx"></demo>

### 边界和端点禁用

禁用规则检查起点和终点。两个可选端点之间可以跨过禁用日期。

<demo src="./__demos__/DateRangeLimits.zh-CN.tsx"></demo>

## 外观与日期展示

### 外观配置对比

<demo src="./__demos__/DateRangeAppearance.zh-CN.tsx"></demo>

### 选择类型总览

<demo src="./__demos__/DateRangeTypes.zh-CN.tsx"></demo>

### 自定义分隔符与占位

<demo src="./__demos__/DateRangeSeparator.zh-CN.tsx"></demo>

## 值模型与输入

### 手输与面板选择

<demo src="../date/__demos__/DateTextEntry.zh-CN.tsx"></demo>

## 交互与字段配置

### 交互状态对比

<demo src="./__demos__/DateRangeStateLab.zh-CN.tsx"></demo>

### 受控关闭被拒绝

<demo src="./__demos__/RejectedClose.zh-CN.tsx"></demo>

### 字段视口与快捷项事件

字段自行管理已选范围，通过 `onValueChange` 通知已确认的变更。示例单独通过 `pickerValue` 和 `onPickerValueChange` 控制日历视口。悬停在快捷项上可预览日期，指针移出后预览保留 100 毫秒。点击快捷项后再确认，即可保存范围。

<demo src="./__demos__/DateRangeFieldTools.zh-CN.tsx"></demo>

### 字段与嵌入式面板

面板中的选择先写入草稿。需要确认时，取消会保留原值。

<demo src="./__demos__/DateRangeEntryBoundary.zh-CN.tsx"></demo>

### 透传配置边界与优先级

<demo src="./__demos__/PopupPlacement.zh-CN.tsx"></demo>

### 复制与编辑

设为 `icon` 后可在输入框中选取和复制文字，点图标或使用键盘打开面板。

<demo src="./__demos__/OpenTriggerTarget.zh-CN.tsx"></demo>

## DateRangePicker {#date-range-picker}

### 基本用法

<demo src="./__demos__/DateRangePickerExample.zh-CN.tsx"></demo>

### 范围分组

按起止端编辑时，可以单独调整一端。双日历反选时，`exchangeTime` 决定两端的时刻是否一起交换。

<demo src="./__demos__/DateRangePickerGrouping.zh-CN.tsx"></demo>

### 季度范围

<demo src="./__demos__/DateRangePickerQuarter.zh-CN.tsx"></demo>

### 选择类型

<demo src="./__demos__/DateRangePickerModes.zh-CN.tsx"></demo>

### 窄屏与组合面板

<demo src="../date/__demos__/ResponsiveDatePanels.zh-CN.tsx"></demo>

### 禁用部分日期

<demo src="./__demos__/DateRangePickerDisabledParts.zh-CN.tsx"></demo>

### 带时间

<demo src="./__demos__/DateRangePickerShowTime.zh-CN.tsx"></demo>

### 端点锁定

锁定的一端保留原值。修改另一端导致起止倒置时，修正日期后才能确认。

<demo src="./__demos__/DateRangePickerEndpointLock.zh-CN.tsx"></demo>

## 更多示例

### 锁定范围端点

<demo src="./__demos__/DateRangeEndpointLocks.zh-CN.tsx"></demo>

### 自定义已选日期

<demo src="./__demos__/DateRangeSelectedSummary.zh-CN.tsx"></demo>

### 自定义打开与清空按钮

<demo src="./__demos__/DateRangeFieldIcons.zh-CN.tsx"></demo>

### 图标触发时的只读与禁用状态

<demo src="./__demos__/DateRangeReferenceState.zh-CN.tsx"></demo>

### 自定义日期触发器

<demo src="./__demos__/CustomDateRangeTrigger.zh-CN.tsx"></demo>

### 面板配置

在「内嵌时间配置」中，面板使用 12 小时制。将结束时间从 06:00 PM 改为 06:15 PM，提交的值仍保留 34 秒。

选择「空范围的默认时刻」，再选 12 月 8 日和 10 日。确认后，开始时间为 09:15，结束时间为 17:45。

<demo src="./__demos__/DateRangePickerOptions.zh-CN.tsx"></demo>

### 今日标记与范围选择

<demo src="../date/__demos__/DateCurrentRange.zh-CN.tsx"></demo>

### 半小时快捷时间

<demo src="./__demos__/QuickTimeChoices.zh-CN.tsx"></demo>

### 单日期与范围面板快捷选项

<demo src="../date/__demos__/DatePanelTools.zh-CN.tsx"></demo>

### 分别编辑起止端点

<demo src="./__demos__/DeliveryWindow.zh-CN.tsx"></demo>

### 跨夏令时的日期范围

<demo src="./__demos__/DateRangeTimeZones.zh-CN.tsx"></demo>

### 编辑回拨后第二次出现的时间

编辑以时间戳保存的端点时保留已有的时区偏移。最早时间限制排除了第一次出现的 01:30。

<demo src="./__demos__/DateRangeRepeatedHour.zh-CN.tsx"></demo>
