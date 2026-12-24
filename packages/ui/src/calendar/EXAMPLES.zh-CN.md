用于展示月历或年历，并支持单日期选择、自定义日期内容和受控状态。表单中的日期输入请使用 Date，带选择面板的复杂选择请使用 DatePicker，日程编排请使用 Scheduler。

`allowSelect={false}` 禁止选择日期并禁用“今天”按钮；前后翻页仍可使用，且不会因此更新选中值。

`dayStartOfWeek`、`isWeek` 和 `modes` 可动态更新。使用受控 `mode` 时，内置切换触发 `onModeChange`，父级决定是否接受；`defaultMode` 仅设置非受控初始模式。

`panel` 使用紧凑视图：年视图显示月份选项，月视图显示紧凑日期。`panelWidth` 以像素设置宽度并支持动态更新；`panelTodayBtn` 显示底部“今天”，选择仍受 `allowSelect` 控制。

键盘可通过 Tab 进入日期区域，方向键移动焦点，Enter 或空格选择；移动焦点不会改变选中值。紧凑年面板按月份移动，禁用选择时仍可浏览。

`renderCell` 用于月视图和完整年视图中的日期，接收 `{ year, month, date }`；紧凑年面板显示月份选项，不渲染日期单元格自定义内容。选择日期或“今天”会触发 `onChange`、`onValueChange` 和 `onPanelChange`；翻页和切换年月会触发 `onPanelChange`。模式切换触发 `onModeChange`。

受控 `value` 的时间值变化时，视图定位到新日期；仅翻页浏览或重新传入相同时间值不会重置视图。外部更新不额外触发 `onPanelChange`。

## 基础示例

### 基础用法

展示并选择日期。

<demo src="./__demos__/CalendarBasic.zh-CN.tsx"></demo>

## 视图与日期展示

### 月视图与年视图

使用 `mode` 控制视图。未传入 `mode` 时，也可以通过头部的模式切换器改变内部视图。

<demo src="./__demos__/CalendarModes.zh-CN.tsx"></demo>

### 一周起始与周序号

`dayStartOfWeek` 控制星期排列，`isWeek` 在日期前显示周序号。

<demo src="./__demos__/CalendarWeekOptions.zh-CN.tsx"></demo>

## 交互与内容定制

### 受控状态与事件

通过 `value` 与 `onValueChange` 从外部设置日期，并通过 `onChange`、`onPanelChange` 区分日期选择和面板翻页。

<demo src="./__demos__/CalendarControlled.zh-CN.tsx"></demo>

### 自定义日期单元格

通过 `renderCell` 可在日期数字下方展示标记、摘要等轻量内容。点击自定义内容所在单元格仍会选择日期。

<demo src="./__demos__/CalendarCustomCell.zh-CN.tsx"></demo>

### 自定义头部标题

`renderHeader` 替换中间标题，上一页、下一页、今天和模式切换仍由 Calendar 管理。

<demo src="./__demos__/CalendarCustomHeader.zh-CN.tsx"></demo>
