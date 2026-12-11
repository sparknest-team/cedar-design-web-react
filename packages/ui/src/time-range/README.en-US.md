# TimeRange

[Time text entry](../time/__demos__/TimeTextEntry.en-US.tsx)

In direct editing mode, the Form.Item label names the group containing both time inputs. The panel trigger and custom suffix buttons keep their own actions. [Automatic labelling and required validation example](__demos__/TimeRangeForm.en-US.tsx)

[Time bounds](__demos__/TimeBounds.en-US.tsx)

[Selection and commit events](__demos__/SelectionEvents.en-US.tsx)

If a controlled popup stays open after confirmation, the same draft submits once. Selecting a new time allows another confirmation. [See the example](./__demos__/RejectedClose.en-US.tsx).

[Field example](__demos__/TimeRangeExample.en-US.tsx)

Each endpoint accepts a `Date`, millisecond timestamp, or formatted string. Both endpoints return formatted strings on commit. [Formats and model values](__demos__/FormatModel.en-US.tsx)

Pass a function to `emptyValue` to compute a fresh value each time the field is cleared. In direct mode the value changes immediately. In click and double-click editors, Cancel discards the draft and Confirm applies it.

Use `onValueChange(value)` to receive the committed value from a field or standalone picker. Use `onChange` when you need the local dates as well. The value callback runs first when both are supplied. Canceling the editor discards the draft.

Set rangeGrouping="endpoint" to edit the endpoints separately and showNextDay to mark an overnight range. Give the field a name and read both endpoints in order with FormData.getAll.

Endpoint buttons display the current time, or “—” for an empty endpoint. Each button’s accessible description identifies the start or end.

In the default side-by-side view, each heading shows its endpoint’s time. Moving focus into the other panel with an arrow key activates its heading. With `rangeGrouping="endpoint"`, use the start and end buttons above the columns. An overnight end time is marked as next day when `showNextDay` is enabled.

Click the selected time again to center it in its scroll column. [Picker options example](__demos__/TimeRangePickerOptions.en-US.tsx)

In direct editing mode, set `openTriggerTarget="icon"` to open the panel by clicking the trigger icon. Keyboard users can still press Arrow Down in the input. The default `"field"` mode also lets users select and copy text. [Complete panel trigger example](__demos__/OpenTriggerTarget.en-US.tsx)

On the standalone picker, `defaultValue` sets the initial selection. If you later supply `value` and then clear it, confirmation stays disabled until you choose a valid range.

Import `TimeRangeInstance` and `TimeRangePickerInstance` from `@cedar-design/ui-react/time-range`. The field ref provides `focus()` and `blur()`. The standalone picker ref points to its root `div`.

Use `timeRangePickerProps` for the panel’s `className`, `style`, and native attributes. Set `format`, `min`, `max`, and selection callbacks on the field. The field’s `popupContainer` takes precedence over `popupProps.popupContainer`.

```tsx
import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

export default function PickupSchedule() {
  const [pickup, setPickup] = useState<TimeModelValue>("09:30");
  const [reminder, setReminder] = useState<TimeModelValue>("08:00");
  const [open, setOpen] = useState(false);
  const [savedHours, setSavedHours] = useState("");
  return <div>
    <CTime name="pickupTime" required aria-label="Pickup time" value={pickup} onValueChange={setPickup} format="HH:mm"
      min="09:00" max="17:30" step={{minute:15}}/>
    <form onSubmit={event => {
      event.preventDefault();
      const hours = new FormData(event.currentTarget).getAll("pickupHours");
      setSavedHours(hours.join(" – "));
    }}>
      <CTimeRange name="pickupHours" required emptyValue={() => []} rangeGrouping="endpoint" defaultValue={["22:00", "02:00"]} format="HH:mm" showNextDay
        placeholder={["Start time", "End time"]}/>
      <button type="submit">Save hours</button>
      <output>{savedHours}</output>
    </form>
    <CTime editMode="dblclick" aria-label="Dispatch cutoff" defaultValue="16:00" format="HH:mm"
      step={{minute:15}}/>
    <CTime value={reminder} onValueChange={setReminder} format="HH:mm" step={{minute:15}}
      open={open} onOpenChange={setOpen}>
      <button type="button" aria-haspopup="dialog" aria-expanded={open}>
        Reminder {typeof reminder === "string" ? reminder : ""}
      </button>
    </CTime>
  </div>;
}
```

Use `TimeRangeEmits` for field events such as opening or clearing, and `TimeRangeSlots` for custom field content. For a standalone panel, use `TimeRangePickerEmits` and `TimeRangePickerSlots`.

## TimeRangePicker

[Panel options and interaction example](__demos__/TimeRangePickerOptions.en-US.tsx)

[Standalone panel example](__demos__/TimeRangePickerExample.en-US.tsx)

[Overnight labels and clearing](./__demos__/OvernightRange.en-US.tsx)
