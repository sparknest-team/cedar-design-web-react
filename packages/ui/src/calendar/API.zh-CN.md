## Calendar API

通过 `@cedar-design/ui-react/calendar` 导入 `Calendar`、`CalendarProps`、`CalendarInstance`、`CalendarMode` 和 `calendarProps`，并加载 `@cedar-design/ui-react/calendar/style` 使用组件样式。

### Calendar 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `Date` | - | 受控当前选中日期。 |
| `defaultValue` | `Date` | - | 非受控初始选中日期；未提供或无效时默认取当天。 |
| `mode` | `CalendarMode`（`'month' \| 'year'`） | - | 受控日历视图模式（月视图或年视图）。 |
| `defaultMode` | `CalendarMode` | `'month'` | 非受控初始视图模式。 |
| `modes` | `readonly CalendarMode[]` | `['month', 'year']` | 头部切换器中允许切换的视图模式列表。 |
| `allowSelect` | `boolean` | `true` | 是否允许点击或按键选择日期。 |
| `panel` | `boolean` | `false` | 是否使用紧凑面板布局模式。 |
| `panelWidth` | `number` | - | 紧凑面板模式（`panel={true}`）下的面板像素宽度。 |
| `panelTodayBtn` | `boolean` | `false` | 紧凑面板模式下是否在底部显示“今天”快捷按钮。 |
| `dayStartOfWeek` | `0 \| 1` | `0` | 一周起始日；`0` 表示周日，`1` 表示周一。 |
| `isWeek` | `boolean` | `false` | 是否启用周模式（展示周序号列并高亮当前选中周）。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderCell` | `(scope: { year: number; month: number; date: number }) => ReactNode` | 自定义日历日期单元格附加内容，`month` 为 `1–12`。 |
| `renderHeader` | `(scope: { year: number; month: number }) => ReactNode` | 自定义日历头部当前年月标题展示内容，`month` 为 `1–12`。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(date: Date) => void` | 选择新日期时触发，返回选中的 `Date` 实例。 |
| `onChange` | `(date: Date) => void` | 选择新日期时触发，与 `onValueChange` 同步通知选值更新。 |
| `onPanelChange` | `(date: Date) => void` | 翻页导航或选中日期引起当前展示面板时间变化时触发。 |
| `onModeChange` | `(mode: CalendarMode) => void` | 在月视图（`'month'`）与年视图（`'year'`）之间切换时触发。 |

### 实例引用

`ref`（类型 `CalendarInstance`，即 `HTMLDivElement`）指向日历根 `div` 元素。
