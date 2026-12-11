# TimeRange

[时间文本输入](../time/__demos__/TimeTextEntry.zh-CN.tsx)

在 `Form.Item` 中直接编辑时间范围时，条目标签会标注包含起止时间的分组。打开面板和自定义后缀按钮保留各自的操作。[自动标签与必填校验示例](__demos__/TimeRangeForm.zh-CN.tsx)

[时间上下限](__demos__/TimeBounds.zh-CN.tsx)

[选择与提交事件](__demos__/SelectionEvents.zh-CN.tsx)

受控弹层在确认后保持打开时，同一份草稿只提交一次。重新选择时间后可以再次确认。[查看示例](./__demos__/RejectedClose.zh-CN.tsx)。

[字段示例](__demos__/TimeRangeExample.zh-CN.tsx)

每个端点可接收 `Date` 对象、毫秒时间戳或已格式化的字符串。提交后，两个端点均返回格式化字符串。[格式与模型值](__demos__/FormatModel.zh-CN.tsx)

可以给 `emptyValue` 传函数，每次清空时计算新值。直接编辑模式立即更新；单击或双击打开的编辑器中，取消会丢弃草稿，确认才会更新字段。

受控字段和独立面板都可以用 `onValueChange(value)` 接收提交值。需要本地日期对象时可用 `onChange`。同时提供两个回调时，值更新先触发；取消弹层草稿不会提交。

设置 rangeGrouping="endpoint" 可分别编辑起点和终点，showNextDay 可标记跨午夜的时段。给表单字段设置 name 后，通过 FormData.getAll 依次取得两个端点。

端点按钮显示当前时刻，空值显示「—」。无障碍描述区分开始和结束。

默认的并排面板会在标题中显示每个端点的时间。用方向键从开始面板移到结束面板时，活动标题会随焦点更新。使用 `rangeGrouping="endpoint"` 时，点顶部的起止时间按钮切换面板，开启 `showNextDay` 后，跨午夜的结束时间显示「次日」。

在直接编辑模式下，`openTriggerTarget="icon"` 将鼠标打开面板的区域限定为触发图标。键盘用户仍可在输入框中按向下方向键打开面板。默认的 `"field"` 模式也支持选中文字进行复制。 [完整打开区域示例](__demos__/OpenTriggerTarget.zh-CN.tsx)

独立面板的 `defaultValue` 用于首次选择。随后传入 `value` 再清空时，确认按钮会禁用，直到重新选好有效范围。

可从 `@cedar-design/ui-react/time-range` 导入 `TimeRangeInstance` 和 `TimeRangePickerInstance`。字段 ref 提供 `focus()` 和 `blur()`，独立面板的 ref 指向根 `div`。

通过 `timeRangePickerProps` 定制面板的 `className`、`style` 和原生属性。在字段上设置 `format`、`min`、`max` 与回调。字段的 `popupContainer` 优先于 `popupProps.popupContainer`。

```tsx
import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

export default function PickupSchedule() {
  const [pickup, setPickup] = useState<TimeModelValue>("09:30");
  const [reminder, setReminder] = useState<TimeModelValue>("08:00");
  const [open, setOpen] = useState(false);
  const [savedHours, setSavedHours] = useState("");
  return <div>
    <CTime name="pickupTime" required aria-label="取件时间" value={pickup} onValueChange={setPickup} format="HH:mm"
      min="09:00" max="17:30" step={{minute:15}}/>
    <form onSubmit={event => {
      event.preventDefault();
      const hours = new FormData(event.currentTarget).getAll("pickupHours");
      setSavedHours(hours.join(" – "));
    }}>
      <CTimeRange name="pickupHours" required emptyValue={() => []} rangeGrouping="endpoint" defaultValue={["22:00", "02:00"]} format="HH:mm" showNextDay
        placeholder={["开始时间", "结束时间"]}/>
      <button type="submit">保存时段</button>
      <output>{savedHours}</output>
    </form>
    <CTime editMode="dblclick" aria-label="发运截止时间" defaultValue="16:00" format="HH:mm"
      step={{minute:15}}/>
    <CTime value={reminder} onValueChange={setReminder} format="HH:mm" step={{minute:15}}
      open={open} onOpenChange={setOpen}>
      <button type="button" aria-haspopup="dialog" aria-expanded={open}>
        提醒时间 {typeof reminder === "string" ? reminder : ""}
      </button>
    </CTime>
  </div>;
}
```

可以用 `TimeRangeEmits` 声明打开、清空等字段事件回调，用 `TimeRangeSlots` 声明自定义字段内容。独立面板对应的类型为 `TimeRangePickerEmits` 和 `TimeRangePickerSlots`。

## TimeRangePicker

[面板配置与交互示例](__demos__/TimeRangePickerOptions.zh-CN.tsx)

[独立面板示例](__demos__/TimeRangePickerExample.zh-CN.tsx)

滚动时间列后，再次点击已选时间可将它移回列中央。[面板配置示例](__demos__/TimeRangePickerOptions.zh-CN.tsx)

[跨日提示与清空示例](./__demos__/OvernightRange.zh-CN.tsx)
