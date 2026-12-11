# Calendar 日历

从 `@cedar-design/ui-react/calendar` 引入 Calendar，并引入 `@cedar-design/ui-react/calendar/style`。ref 指向日历的根 div。

| 属性 | 用法 |
| --- | --- |
| value、defaultValue | 受控日期或非受控初始日期，类型为 Date。默认选中今天。 |
| mode、defaultMode | 受控视图或初始视图，可选 month、year，默认为 month。 |
| modes | 头部显示的视图选项，默认包含月和年。 |
| allowSelect | 默认为 true。关闭后仍可浏览其他月份和年份。 |
| panel、panelWidth | 启用紧凑面板并指定像素宽度。紧凑年视图按月选择。 |
| panelTodayBtn | 在紧凑面板底部增加“今天”按钮。 |
| dayStartOfWeek、isWeek | 以周日（0，默认）或周一（1）开始，可显示周号。 |
| renderHeader、renderCell | 自定义标题或日期内容，参数分别为 {year, month} 和 {year, month, date}。月份从 1 开始。 |
| onChange、onValueChange、onPanelChange | 选择日期时依次回调，各收到一个 Date。仅翻页时只触发 onPanelChange。 |
| onModeChange | 切换视图时收到 month 或 year。受控时由调用方更新 mode。 |

使用 Tab 进入日期区域，方向键移动焦点，Enter 或空格选择。普通年视图允许选择具体日期。紧凑年视图按三列排列，选择月份时返回该月第一天。

完整年视图会将每个日期格的年月日传给 `renderCell`。开启 `isWeek` 时，点击日期格的留白或自定义内容都可选中当天。[年度库存日历示例](./__demos__/CalendarYearDemo.zh-CN.tsx)

切换视图后，如果之前聚焦的日期已离开当前页面，Tab 会进入当前页面日期所在的格子。切换视图会保留已选日期。

可用 `CalendarEmits` 声明日期选择、面板切换和模式切换回调，用 `CalendarSlots` 声明自定义日期单元格和表头。

日期单元格内的自定义内容随单元格处理点击和焦点。通过 React Portal 渲染到单元格外的操作可以独立交互。
