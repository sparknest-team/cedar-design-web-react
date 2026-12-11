import { useId, useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function CustomDateTrigger() {
  const id = useId();
  const [value, setValue] = useState<CalendarSelection>("2026-12-10");

  return <div>
    <label htmlFor={id}>取件日期</label>
    <CDate id={id} aria-label="取件日期" editMode="direct"
      value={value} onValueChange={setValue} valueFormat="YYYY-MM-DD" format="YYYY-MM-DD"
      renderTrigger={({text, open, buttonProps}) =>
        <button {...buttonProps}>
          <strong>{text}</strong> <span aria-hidden="true">{open ? "▴" : "▾"}</span>
        </button>
      } />
  </div>;
}
