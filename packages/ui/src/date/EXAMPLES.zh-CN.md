选择一个日期。用 `format` 设置输入框文字，用 `valueFormat` 设置提交值的格式。

## 基础示例

### 日期

用方向键浏览日期，按 Escape 关闭弹层。

展开时，原生 combobox 通过 `aria-controls` 关联当前实例的命名弹层；关闭后同步更新状态并移除关联。`aria-label`、`aria-describedby` 可传递给原生控件。自定义 `renderSelected` / `renderTrigger` 需自行保留可访问名称、键盘操作和状态关联。

<demo src="./__demos__/DateExample.zh-CN.tsx"></demo>

### 日期时间

<demo src="./__demos__/DateShowTime.zh-CN.tsx"></demo>

### 使用格式化的值

同一个日期可以保存为字符串、`Date` 对象或时间戳。切换格式后查看绑定值。

<demo src="./__demos__/DateModelFormats.zh-CN.tsx"></demo>

### 月份

<demo src="./__demos__/DateMonth.zh-CN.tsx"></demo>

### 年份

<demo src="./__demos__/DateYear.zh-CN.tsx"></demo>

### 季度

<demo src="./__demos__/DateQuarter.zh-CN.tsx"></demo>

### 周

<demo src="./__demos__/DateWeek.zh-CN.tsx"></demo>

## 外观与日期展示

### 外观配置对比

<demo src="./__demos__/DateAppearance.zh-CN.tsx"></demo>

### 表单控件尺寸对照

<demo src="../field-decorator/__demos__/ControlSizes.zh-CN.tsx"></demo>

### 选择类型总览

<demo src="./__demos__/DateTypes.zh-CN.tsx"></demo>

### 日期语言的实例隔离

显示文字随界面语言变化。带月份名称的 `valueFormat` 仍按英文读写，切换语言不会改动已保存的值。

<demo src="./__demos__/DateLocaleIsolation.zh-CN.tsx"></demo>

## 值模型与输入

### 字符串模型：年月日、年月与月日范围

显示月日但需要区分年份时，把年份保留在 `valueFormat` 中。

<demo src="./__demos__/DateStringValues.zh-CN.tsx"></demo>

### 周与季度手输

<demo src="./__demos__/DatePeriodText.zh-CN.tsx"></demo>

### 手输与面板选择

<demo src="./__demos__/DateTextEntry.zh-CN.tsx"></demo>

## 交互与字段配置

### 交互状态对比

<demo src="./__demos__/DateStateLab.zh-CN.tsx"></demo>

### 受控关闭被拒绝

<demo src="./__demos__/RejectedClose.zh-CN.tsx"></demo>

### 字段视口与快捷项事件

<demo src="./__demos__/DateFieldTools.zh-CN.tsx"></demo>

### 统一字段与提交

<demo src="./__demos__/DateFieldProtocol.zh-CN.tsx"></demo>

### 字段与嵌入式面板

面板中的选择先写入草稿。需要确认时，取消会保留原值。

<demo src="./__demos__/DateSelectionLimits.zh-CN.tsx"></demo>

### 透传配置边界与优先级

<demo src="./__demos__/PopupPlacement.zh-CN.tsx"></demo>

### 复制与编辑

设为 `icon` 后可在输入框中选取和复制文字，点图标或使用键盘打开面板。

<demo src="./__demos__/OpenTriggerTarget.zh-CN.tsx"></demo>

## DatePicker {#date-picker}

### 基础示例

#### 基本用法

<demo src="./__demos__/DatePickerExample.zh-CN.tsx"></demo>

### 日期视图与展示

#### 选择类型

<demo src="./__demos__/DatePickerModes.zh-CN.tsx"></demo>

#### 月份标签

<demo src="./__demos__/DatePickerMonthLabels.zh-CN.tsx"></demo>

#### 窄屏与组合面板

<demo src="./__demos__/ResponsiveDatePanels.zh-CN.tsx"></demo>

### 时间与选择规则

#### 带时间

<demo src="./__demos__/DatePickerShowTime.zh-CN.tsx"></demo>

#### 禁用部分日期

<demo src="./__demos__/DatePickerDisabledParts.zh-CN.tsx"></demo>

#### 当前日期与范围策略

<demo src="./__demos__/DateCurrentRange.zh-CN.tsx"></demo>

#### 内嵌时间与滚轮展示

<demo src="./__demos__/DatePickerTimePresentation.zh-CN.tsx"></demo>

### 快捷工具与定制

#### 预设快捷选择

<demo src="./__demos__/DatePickerShortcuts.zh-CN.tsx"></demo>

#### 额外页脚

<demo src="./__demos__/DatePickerFooter.zh-CN.tsx"></demo>

#### 快捷选项与日历视口

翻月改变可见日期，选择快捷项才会改变选择。

<demo src="./__demos__/DatePanelTools.zh-CN.tsx"></demo>
