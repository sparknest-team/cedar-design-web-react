# DateRange 日期范围

- [日期文本输入](../date/__demos__/DateTextEntry.zh-CN.tsx)
- [今日标记与范围选择](../date/__demos__/DateCurrentRange.zh-CN.tsx)
- [响应式日期面板](../date/__demos__/ResponsiveDatePanels.zh-CN.tsx)

[半小时快捷时间](__demos__/QuickTimeChoices.zh-CN.tsx)

[季度范围](__demos__/QuarterRange.zh-CN.tsx)

[日期范围限制](__demos__/DateRangeLimits.zh-CN.tsx)

[受控关闭被拒绝](__demos__/RejectedClose.zh-CN.tsx)

[字段示例](__demos__/DateRangeExample.zh-CN.tsx)

[快捷选项与受控日历视口](__demos__/DateRangeFieldTools.zh-CN.tsx)

字段和独立面板共用当前选择。切换「包含时间」后，纯日期和日期时间分别保留各自的值。[完整分组示例](__demos__/DateRangeGrouping.zh-CN.tsx)

受控字段和独立面板可用 `onValueChange(value)` 更新选值；需要解析后的日期和显示文本时使用 `onChange(value, dates, texts)`。同时提供两个回调时，选值更新先触发。

按端点编辑时，受控值可以用 `[null, null]` 表示两个空日期。开启确认后，只选一端会保留草稿，选齐并确认后才会触发 `onChange`。

从 `@cedar-design/ui-react/date-range` 导入 `DateRange` 或 `DateRangePicker`，并导入 `@cedar-design/ui-react/date-range/style` 加载样式。

在直接编辑模式下，`openTriggerTarget="icon"` 将鼠标打开面板的区域限定为触发图标。键盘用户仍可在输入框中按向下方向键打开面板。默认的 `"field"` 模式也支持选中文字进行复制。 [完整打开区域示例](__demos__/OpenTriggerTarget.zh-CN.tsx)

[受控弹层位置](__demos__/PopupPlacement.zh-CN.tsx)

在日期范围字段中，聚焦开始或结束输入框后打开日历，点击「此刻」会更新对应端点的草稿。如果开始端已禁用，则更新结束端。点击「确定」后才会触发 `onChange`，即使面板开启了 `disableConfirm`。双日历中，两端均可编辑时，如果「此刻」使范围反序，面板会在确认前按日期排序。默认让时刻跟随日期；设置 `exchangeTime={false}` 可让开始和结束端各自保留时刻。按端点编辑或锁定一端时，反序草稿会显示错误提示。

独立面板默认从开始端选取。传入 `showNowButton={false}` 可隐藏「此刻」。面板按 `timeZone` 和 `valueFormat` 计算当前值。[完整送达日期范围示例](../date/__demos__/DatePickerDemo.zh-CN.tsx)

默认分组 `rangeGrouping="part"` 会显示两个日历。启用 `showTime` 后，点击底部时间按钮可同时查看起止时间列。重新选择已有范围时，先点较晚日期再点较早日期，默认会按日期排序，起点和终点各自保留原来的时间。设置 `exchangeTime={true}` 可让时间随日期交换。点击「开始时间」或「结束时间」标题可切换当前编辑的端点。直接选择另一侧的时或分也会切换端点。切换视图会清除悬停预览，并保留已选择的日期。切回日历后，在任一月份选日期都会编辑当前端点，并保留该端点的时间。两个日历传给 `dateRender` 的 `type` 和传给 `disabledDate` 的端点相同。

## 分别编辑起止端点

设置 `rangeGrouping="endpoint"` 后，点选开始或结束按钮即可在同一日历编辑对应端点。日历只高亮当前端点。开启时间选择后，半小时选项遵循当前端点的禁用规则。反序草稿可继续调整，顺序有效后才能提交。

端点模式下，面板使用单个日历的宽度。启用时间后，快捷时间列默认额外占用 76px。可在面板的祖先元素上设置 `--c-date-picker-quick-time-width` 调整列宽。

端点按钮显示日期。底部按钮在日历视图显示当前端点的时间，在时间视图显示对应的日期。可设置 `timePickerProps.format` 调整底部时间的格式。端点按钮的无障碍描述区分开始和结束。

底部可显示快捷选项和起止顺序提示。开启 `showTime` 时，点击时钟按钮进入时间编辑，点击日历按钮返回。设置 `format="YYYY-MM-DD HH:mm"` 可只显示时、分；编辑分钟会保留已有的秒数。

```tsx
import { useState } from "react";

export default function DeliveryWindow() {
  const [window, setWindow] = useState(["2026-12-02 09:00:00", "2026-12-05 18:00:00"]);
  return <section aria-label="送达时间范围">
    <CDateRangePicker rangeGrouping="endpoint" showTime disableConfirm={false} value={window}
      onChange={next => {
        if (Array.isArray(next) && next.every((part): part is string => typeof part === "string")) setWindow(next);
      }}/>
    <output>{window.join(" – ")}</output>
  </section>;
}
```

## 自定义分隔符

`separator` 设置文本分隔符并用于阅读态。直接编辑时，`renderSeparator` 可返回自定义内容。[自定义日期范围分隔符](./__demos__/DateRangeSeparator.zh-CN.tsx)

## DateRangePicker

[面板配置与交互示例](__demos__/DateRangePickerOptions.zh-CN.tsx)

[单日期与范围面板快捷选项](../date/__demos__/DatePanelTools.zh-CN.tsx)

[独立面板示例](__demos__/DateRangePickerExample.zh-CN.tsx)

未指定面板月份时，DateRangePicker 会打开已保存的起始月及其下一月。可用 pickerValue 或 defaultPickerValue 显式指定两个不相邻的月份。点击可用的快捷项会请求显示目标范围，即使已关闭悬停预览。

[独立面板边界与自定义确认](./__demos__/DateRangeEntryBoundary.zh-CN.tsx)

[端点锁定与面板关闭示例](./__demos__/DateRangeEndpointLocks.zh-CN.tsx)

## 自定义字段按钮

直接编辑时，`renderSuffixIcon` 接收 `focus` 和 `popupOpen`，返回原生打开按钮中的内容。`renderClearIcon` 提供 `buttonProps`，也可调用 `clear(event)`。[自定义打开与清空按钮](./__demos__/DateRangeFieldIcons.zh-CN.tsx)

## 自定义已选内容

`renderSelected` 可在直接编辑时替换字段默认输入框。实例的 `focus()` 会聚焦已有名称的日历按钮。按 Enter 打开面板。[自定义已选内容](./__demos__/DateRangeSelectedSummary.zh-CN.tsx)

## 自定义触发器

直接编辑时，`renderTrigger` 可替换整个字段触发器。将返回的 `buttonProps` 传给原生按钮，以保留字段名称、键盘操作和面板关联。回调还提供 `value`、`text` 和 `open`。[自定义触发器](__demos__/CustomDateRangeTrigger.zh-CN.tsx)
