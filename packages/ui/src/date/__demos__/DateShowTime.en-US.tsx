import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateShowTime() {
  const [minute, setMinute] = useState<CalendarSelection>();
  const [second, setSecond] = useState<CalendarSelection>();

  return (
    <CSpace direction="column" size="lg">
      <span>Minute precision with explicit display and model formats</span>
      <CDate
        aria-label="Date and time to the minute"
        value={minute}
        onValueChange={setMinute}
        showTime
        format="YYYY-MM-DD HH:mm"
        valueFormat="YYYY-MM-DD HH:mm"
        clearable
      />
      <span>Committed value: {typeof minute === "string" && minute ? minute : "None"}</span>
      <span>Second precision with the default date-time format</span>
      <CDate
        aria-label="Date and time to the second"
        value={second}
        onValueChange={setSecond}
        showTime
        clearable
      />
      <span>Committed value: {typeof second === "string" && second ? second : "None"}</span>
    </CSpace>
  );
}
