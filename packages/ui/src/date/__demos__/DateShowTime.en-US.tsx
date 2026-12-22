import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateShowTime() {
  const [minute, setMinute] = useState<CalendarSelection>();
  const [second, setSecond] = useState<CalendarSelection>();

  return (
    <CSpace direction="column" size="lg">
      <span>Minutes: set both the display and saved formats</span>
      <CDate
        aria-label="Date and time to the minute"
        value={minute}
        onValueChange={setMinute}
        showTime
        format="YYYY-MM-DD HH:mm"
        valueFormat="YYYY-MM-DD HH:mm"
        clearable
      />
      <span>Saved value: {typeof minute === "string" && minute ? minute : "No selection"}</span>
      <span>Seconds: the default date-time format</span>
      <CDate
        aria-label="Date and time to the second"
        value={second}
        onValueChange={setSecond}
        showTime
        clearable
      />
      <span>Saved value: {typeof second === "string" && second ? second : "No selection"}</span>
    </CSpace>
  );
}
