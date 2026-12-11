# Time

[时间文本输入](__demos__/TimeTextEntry.zh-CN.tsx)

`emptyValues` 指定哪些模型值视为空，`emptyValue` 指定清空时提交的值。字段的空值列表会覆盖 Form.Item 与 Form 的配置，必填校验也使用这份列表。[必填时间与自定义空值](__demos__/RequiredTime.zh-CN.tsx)

[时间上下限](__demos__/TimeBounds.zh-CN.tsx)

[选择与提交事件](__demos__/SelectionEvents.zh-CN.tsx)

受控弹层在确认后保持打开时，同一份草稿只提交一次。重新选择时间后可以再次确认。[查看示例](./__demos__/RejectedClose.zh-CN.tsx)。

[字段示例](__demos__/TimeExample.zh-CN.tsx)

`Date` 对象和毫秒时间戳按本地时间显示，提交选值时返回指定格式的字符串。方括号内的文字会原样显示，例如 `[时间] HH:mm`。[格式与模型值](__demos__/FormatModel.zh-CN.tsx)

可以给 `emptyValue` 传函数，每次清空时计算新值。直接编辑模式立即更新；单击或双击打开的编辑器中，取消会丢弃草稿，确认才会更新字段。

受控字段和独立面板都可以用 `onValueChange(value)` 接收提交值。需要本地日期对象时可用 `onChange`。同时提供两个回调时，值更新先触发；取消弹层草稿不会提交。

用 format="HH:mm" 显示时分，min 和 max 限定可选时段，step 设置分钟间隔。将 onChange 返回的值写回 value 可以维护受控的取件时间。

在直接编辑模式下，`openTriggerTarget="icon"` 将鼠标打开面板的区域限定为触发图标。键盘用户仍可在输入框中按向下方向键打开面板。默认的 `"field"` 模式也支持选中文字进行复制。 [完整打开区域示例](__demos__/OpenTriggerTarget.zh-CN.tsx)

独立面板的 `defaultValue` 用于首次选择。随后传入 `value` 再清空时，确认按钮会禁用，直到重新选好有效时间。

可从 `@cedar-design/ui-react/time` 导入 `TimeInstance` 和 `TimePickerInstance`。字段 ref 提供 `focus()` 和 `blur()`，独立面板的 ref 指向根 `div`。

通过 `timePickerProps` 定制面板的 `className`、`style` 和原生属性。在字段上设置 `format`、`min`、`max` 与回调。字段的 `popupContainer` 优先于 `popupProps.popupContainer`。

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

可以用 `TimeEmits` 声明打开、清空等字段事件回调，用 `TimeSlots` 声明自定义字段内容。独立面板对应的类型为 `TimePickerEmits` 和 `TimePickerSlots`。当面板的 type 为 `"time-range"` 时，给面板类型传入同名泛型参数即可获得范围回调签名。

## TimePicker

[面板配置与交互示例](__demos__/TimePickerOptions.zh-CN.tsx)

可在独立面板中选择草稿、用外部值替换草稿，再切换为选择后立即提交。 [完整确认示例](./__demos__/TimePanelDemo.zh-CN.tsx)

[多时间字段切换示例](./__demos__/MultipleTimeFields.zh-CN.tsx)

[动态步长与受控确认示例](./__demos__/DynamicTimeSteps.zh-CN.tsx)

[默认值和受控面板](./__demos__/TimeFieldDefaultState.zh-CN.tsx)
