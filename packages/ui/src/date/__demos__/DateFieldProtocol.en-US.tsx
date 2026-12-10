import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];
type TimeValue = string | number | Date | null | undefined;
type TimeRangeValue = (string | number | Date | undefined)[] | null | undefined;

export default function DateFieldProtocol() {
  const [disabled, setDisabled] = useState(false);
  const [date, setDate] = useState<CalendarSelection>("2026-09-22");
  const [dateRange, setDateRange] = useState<CalendarSelection>(["2026-09-22", "2026-09-24"]);
  const [time, setTime] = useState<TimeValue>("09:00:00");
  const [timeRange, setTimeRange] = useState<TimeRangeValue>(["23:00:00", "01:00:00"]);

  return (
    <CSpace direction="column" size={12}>
      <p>In range fields, click the end input to start from the end side. Tabbing between endpoints preserves the draft; press Enter or leave the field to commit.</p>
      <CSpace align="center">
        <span>Disable fields</span>
        <CSwitch aria-label="Disable fields" value={disabled} onValueChange={(next) => setDisabled(next === true)} />
      </CSpace>
      <CDate aria-label="Date" value={date} onValueChange={setDate} disabled={disabled} clearable placeholder="Date" />
      <CDateRange value={dateRange} onValueChange={setDateRange} disabled={disabled} clearable placeholder={["Start date", "End date"]} />
      <CTime aria-label="Time" value={time} onValueChange={setTime} disabled={disabled} clearable placeholder="Time" />
      <CTimeRange value={timeRange} onValueChange={setTimeRange} disabled={disabled} clearable showNextDay placeholder={["Start time", "End time"]} />
      <p>Date: {typeof date === "string" && date ? date : "None"}; Date range: {JSON.stringify(dateRange)}</p>
      <p>Time: {typeof time === "string" && time ? time : "None"}; Time range: {JSON.stringify(timeRange)}</p>
    </CSpace>
  );
}
