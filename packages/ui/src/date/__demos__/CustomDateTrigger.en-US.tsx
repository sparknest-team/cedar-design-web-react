import { useId, useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function CustomDateTrigger() {
  const id = useId();
  const [value, setValue] = useState<CalendarSelection>("2026-12-10");

  return <div>
    <label htmlFor={id}>Pickup date</label>
    <CDate id={id} aria-label="Pickup date" editMode="direct"
      value={value} onValueChange={setValue} valueFormat="YYYY-MM-DD" format="YYYY-MM-DD"
      renderTrigger={({text, open, buttonProps}) =>
        <button {...buttonProps}>
          <strong>{text}</strong> <span aria-hidden="true">{open ? "▴" : "▾"}</span>
        </button>
      } />
  </div>;
}
