import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateModelFormats() {
  const [timestamp, setTimestamp] = useState<CalendarSelection>(() => new Date(2026, 8, 15).getTime());
  const [date, setDate] = useState<CalendarSelection>(() => new Date(2026, 8, 16));

  return (
    <CSpace direction="column" size={12}>
      <CDate aria-label="Millisecond timestamp date" editMode="direct" inputEditable value={timestamp}
        onValueChange={setTimestamp} valueFormat="timestamp" format="DD/MM/YYYY"
        emptyValues={[0]} emptyValue={0} clearable placeholder="Select a date" />
      <p>Timestamp model: <output>{String(timestamp ?? "")}</output></p>
      <CDate aria-label="Date object" editMode="direct" inputEditable value={date}
        onValueChange={setDate} clearable={false} valueFormat="Date" format="YYYY-MM-DD" />
      <p>Date object model: <output>{date instanceof Date ? date.toLocaleDateString("en-US") : String(date ?? "")}</output></p>
    </CSpace>
  );
}
