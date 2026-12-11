## 基础示例

### 基本用法

<demo src="./__demos__/TimeRangeExample.zh-CN.tsx"></demo>

### 起止时间分组

对比并排显示起止列和逐端点编辑。打开结束时间字段，调整时间并确认，查看保存后的时段。

<demo src="./__demos__/TimeRangeGrouping.zh-CN.tsx"></demo>

## 外观与展示

### 尺寸

在相同宽度下对比五种字段尺寸。

<demo src="./__demos__/TimeRangeSizes.zh-CN.tsx"></demo>

### 字段外观

切换浮动提示、错误状态和边框，查看时间字段的外观变化。

<demo src="./__demos__/FieldAppearance.zh-CN.tsx"></demo>

### 时段格式与 12 小时制

对比仅显示时分、精确到秒、含固定文字和 12 小时跨日时段。编辑任一端点并确认，查看保存后的值。

<demo src="./__demos__/TimeRangeFormats.zh-CN.tsx"></demo>

### 占位提示

分别设置起止端点为空时的提示。

<demo src="./__demos__/TimeRangePlaceholders.zh-CN.tsx"></demo>

### 次日标记

<demo src="./__demos__/OvernightRange.zh-CN.tsx"></demo>

## 值模型与选择规则

### 格式与模型值

<demo src="./__demos__/FormatModel.zh-CN.tsx"></demo>

### 时、分、秒步长

试用 15 分钟和 10 秒的步长。切换面板的小时制后，保存值仍使用 `HH:mm:ss`。

<demo src="./__demos__/TimeRangeSteps.zh-CN.tsx"></demo>

### 时间上下限

<demo src="./__demos__/TimeBounds.zh-CN.tsx"></demo>

## 输入与状态控制

### 交互状态对比

<demo src="./__demos__/TimeRangeStateLab.zh-CN.tsx"></demo>

### 手输与面板选择

<demo src="./__demos__/TimeRangeTextEntry.zh-CN.tsx"></demo>

### 默认值与受控状态

第一个字段从 `defaultValue` 开始。取消勾选下方选项，再尝试打开面板或清空时段，可以对照组件发出的请求和父组件接受的状态。

<demo src="./__demos__/TimeRangeDefaultState.zh-CN.tsx"></demo>

### 选择与提交事件

<demo src="./__demos__/SelectionEvents.zh-CN.tsx"></demo>

### 面板打开区域

<demo src="./__demos__/OpenTriggerTarget.zh-CN.tsx"></demo>

## TimeRangePicker {#time-range-picker}

### 基本用法

<demo src="./__demos__/TimeRangePickerExample.zh-CN.tsx"></demo>

### 独立面板的起止分组

编辑草稿时切换布局，确认后保存修改。

<demo src="./__demos__/TimeRangePickerGrouping.zh-CN.tsx"></demo>

### 定制格式

<demo src="./__demos__/TimeRangePickerFormat.zh-CN.tsx"></demo>

### 十二小时制

<demo src="./__demos__/TimeRangePickerTwelveHours.zh-CN.tsx"></demo>

### 禁用部分时间

<demo src="./__demos__/TimeRangePickerDisabledParts.zh-CN.tsx"></demo>

### 定制步长

<demo src="./__demos__/TimeRangePickerStep.zh-CN.tsx"></demo>

### 跳过确认

<demo src="./__demos__/TimeRangePickerNoConfirm.zh-CN.tsx"></demo>

### 次日标记

<demo src="./__demos__/TimeRangePickerNextDay.zh-CN.tsx"></demo>

### 纯面板确认与禁用选项

<demo src="./__demos__/TimeRangePanelBehavior.zh-CN.tsx"></demo>

## 更多示例

### 受控关闭被拒绝

<demo src="./__demos__/RejectedClose.zh-CN.tsx"></demo>

### 显式保存守卫

打开配送时间段，修改开始时间并确认。首次保存被拒绝时，草稿会留在弹层。再次确认即可保存。

<demo src="./__demos__/TimeRangeSaveGuard.zh-CN.tsx"></demo>

### 时间范围自动标签

<demo src="./__demos__/TimeRangeForm.zh-CN.tsx"></demo>

### 面板配置

<demo src="./__demos__/TimeRangePickerOptions.zh-CN.tsx"></demo>
