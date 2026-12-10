# Time

[Time text entry](__demos__/TimeTextEntry.en-US.tsx)

`emptyValues` controls which model values count as empty. `emptyValue` sets the value submitted on clear. A field's empty-value list overrides Form.Item and Form settings and also applies to required validation. [Required time with a custom empty value](__demos__/RequiredTime.en-US.tsx)

[Time bounds](__demos__/TimeBounds.en-US.tsx)

[Selection and commit events](__demos__/SelectionEvents.en-US.tsx)

If a controlled popup stays open after confirmation, the same draft submits once. Selecting a new time allows another confirmation. [See the example](./__demos__/RejectedClose.en-US.tsx).

[Field example](__demos__/TimeExample.en-US.tsx)

`Date` objects and millisecond timestamps display in local time. Committing a selection returns a string in the chosen format. Square brackets preserve literal text, as in `[Time] HH:mm`. [Formats and model values](__demos__/FormatModel.en-US.tsx)

Pass a function to `emptyValue` to compute a fresh value each time the field is cleared. In direct mode the value changes immediately. In click and double-click editors, Cancel discards the draft and Confirm applies it.

Use `onValueChange(value)` to receive the committed value from a field or standalone picker. Use `onChange` when you need the local dates as well. The value callback runs first when both are supplied. Canceling the editor discards the draft.

Use format="HH:mm" to display hours and minutes. Set min and max for the available window and step for the minute interval. Store the value from onChange to control the pickup time.

In direct editing mode, set `openTriggerTarget="icon"` to open the panel by clicking the trigger icon. Keyboard users can still press Arrow Down in the input. The default `"field"` mode also lets users select and copy text. [Complete panel trigger example](__demos__/OpenTriggerTarget.en-US.tsx)

On the standalone picker, `defaultValue` sets the initial selection. If you later supply `value` and then clear it, confirmation stays disabled until you choose a valid time.

Import `TimeInstance` and `TimePickerInstance` from `@cedar-design/ui-react/time`. The field ref provides `focus()` and `blur()`. The standalone picker ref points to its root `div`.

Use `timePickerProps` for the panel’s `className`, `style`, and native attributes. Set `format`, `min`, `max`, and selection callbacks on the field. The field’s `popupContainer` takes precedence over `popupProps.popupContainer`.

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

Use `TimeEmits` for field events such as opening or clearing, and `TimeSlots` for custom field content. For a standalone panel, use `TimePickerEmits` and `TimePickerSlots`. For a range panel, pass `"time-range"` as the type argument.

## TimePicker

[Panel options and interaction example](__demos__/TimePickerOptions.en-US.tsx)

Try selecting a draft, replacing it externally, and switching to immediate submission. [Complete confirmation example](./__demos__/TimePanelDemo.en-US.tsx)

[Switch between time fields](./__demos__/MultipleTimeFields.en-US.tsx)

[Dynamic steps and controlled confirmation](./__demos__/DynamicTimeSteps.en-US.tsx)

[Default value and controlled panel](./__demos__/TimeFieldDefaultState.en-US.tsx)
