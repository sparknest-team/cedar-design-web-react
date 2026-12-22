`Time` 是带输入框和弹层的时间字段，`TimePicker` 是可直接嵌入页面的纯面板。本页集中展示两者及其共有配置：表单录入使用字段，自定义布局使用面板。时间范围字段请使用 [`TimeRange`](/components/time-range/)。

父组件在确认后受控保持弹层展开时，没有新选择的重复确认不会重复提交；新的时间选择会开启新事务，可以再次确认。展开时，原生 combobox 通过 `aria-controls` 关联当前实例的命名弹层；关闭后同步更新状态并移除关联。`aria-label`、`aria-describedby` 可传递给原生控件；自定义 `renderSelected` 或触发子节点需自行保留可访问名称、键盘操作和状态关联。

上方章节对照共有的格式、步长和边界；下方 [`TimePicker`](#time-picker) 章节展示纯面板的选择与确认交互。输入、清空和弹层控制属于 `Time`，纯面板独立管理草稿。

## 基础示例

### 基本用法

<demo src="./__demos__/TimeExample.zh-CN.tsx"></demo>

## 外观与展示

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="./__demos__/Appearance.zh-CN.tsx"></demo>

### 尺寸

通过 `size` 设置五档字段尺寸。

<demo src="./__demos__/TimeSizes.zh-CN.tsx"></demo>

### 表单控件尺寸对照

切换五档 `size` 和三种字段 `variant`，比较单行表单控件的高度表现。

<demo src="../field-decorator/__demos__/ControlSizes.zh-CN.tsx"></demo>

### 字段外壳与配置边界

`hint` 控制浮动提示（存在外置 `FormItem` 标签时不启用），`status` 控制语义状态色，默认外观变体为 `outline`。

<demo src="./__demos__/FieldAppearance.zh-CN.tsx"></demo>

### 时间格式与十二小时制

比较分钟、秒、方括号固定文字与十二小时显示；注意午夜 `12 AM` 与中午 `12 PM` 的区别。未设置 `format` 时默认 `HH:mm:ss`，开启 `use12Hours` 后默认 `hh:mm:ss a`。

<demo src="./__demos__/TimeFormatComparison.zh-CN.tsx"></demo>

## 值模型与选择规则

### 模型类型与固定文字

字符串按 `format` 严格解析，`Date` 和毫秒时间戳按本地时间反显；提交选值时始终输出格式化字符串。

<demo src="./__demos__/FormatModel.zh-CN.tsx"></demo>

### 独立步长示例

以 0 点为起点计算候选步长，十二小时制仅改变显示；确认时按当前步长与禁用规则重新校验，切换规则不会自动改写已提交值。

<demo src="./__demos__/DynamicTimeSteps.zh-CN.tsx"></demo>

### 跳过确认

开启 `disableConfirm` 后，有效选择会立即提交并请求关闭弹层。

<demo src="./__demos__/TimeNoConfirm.zh-CN.tsx"></demo>

### 时间上下限

`min` 与 `max` 采用 24 小时制 `HH:mm` 或 `HH:mm:ss` 且包含端点；动态收紧边界不会改写外部值，但越界候选无法确认。

<demo src="./__demos__/TimeBounds.zh-CN.tsx"></demo>

## 输入与状态控制

### 交互状态对比

在同一实例上切换 `disabled` 与 `readOnly`，比较可编辑性和交互反馈。

<demo src="./__demos__/TimeStateLab.zh-CN.tsx"></demo>

### 手输与面板选择

`inputEditable` 默认为 `true`；按 Enter 或失焦提交，按 Esc 撤销，手输同样遵循格式、步长与边界规则。

<demo src="./__demos__/TimeTextEntry.zh-CN.tsx"></demo>

### 默认值与受控值

`defaultValue` 初始化非受控值；显式传入 `value`、`open` 并配合 `onValueChange`、`onOpenChange` 进行受控管理。

<demo src="./__demos__/TimeFieldDefaultState.zh-CN.tsx"></demo>

### 选择与提交

`onSelect` 记录草稿变化，`onChange` 记录提交变更；外部直接替换受控 `value` 会重置草稿并更新反显，不触发 `onSelect` 或 `onChange`。

<demo src="./__demos__/SelectionEvents.zh-CN.tsx"></demo>

### 多个字段与浮层切换

切换到其他字段会关闭前一个面板并丢弃未确认的草稿，清空操作只影响当前字段。

<demo src="./__demos__/MultipleTimeFields.zh-CN.tsx"></demo>

### 复制与编辑

设置 `openTriggerTarget="icon"` 时，点击输入区可编辑或复制文本，仅右侧图标响应点击打开面板。

<demo src="./__demos__/OpenTriggerTarget.zh-CN.tsx"></demo>

## TimePicker {#time-picker}

### 基础示例

#### 基本用法

默认只渲染时间选择面板。

<demo src="./__demos__/TimePickerBasic.zh-CN.tsx"></demo>

### 格式与展示

#### 定制格式

通过 `format` 控制显示列与格式化字符串。

<demo src="./__demos__/TimePickerFormat.zh-CN.tsx"></demo>

#### 十二小时制

开启 `use12Hours` 后按十二小时制与上/下午列展示。

<demo src="./__demos__/TimePickerTwelveHours.zh-CN.tsx"></demo>

### 选择规则与交互

#### 禁用部分时间选项

`disabledHours`、`disabledMinutes`、`disabledSeconds` 回调中的小时参数始终使用 `0–23` 的 24 小时制，与面板是否开启 `use12Hours` 无关；切换 AM/PM 后会重新计算禁用选项。

<demo src="./__demos__/TimePickerDisabledParts.zh-CN.tsx"></demo>

#### 定制步长

通过 `step` 分别设置时、分、秒递增步长。

<demo src="./__demos__/TimePickerStep.zh-CN.tsx"></demo>

#### 跳过确认

纯面板开启 `disableConfirm` 后，有效选择立即提交，面板保持可见。

<demo src="./__demos__/TimePickerNoConfirm.zh-CN.tsx"></demo>

#### 纯面板确认与禁用选项

纯面板默认确认后提交：选择时仅触发 `onSelect`，确认后才通过 `onValueChange` / `onChange` 更新值并触发 `onConfirm`；开启 `disableConfirm` 后有效选择立即提交。`hideDisabledOptions` 可隐藏禁用项，`renderExtra` 可定制底部附加说明，外部受控 `value` 更新会重置未提交草稿且不主动触发选择或变更事件。

<demo src="./__demos__/TimePanelDemo.zh-CN.tsx"></demo>
