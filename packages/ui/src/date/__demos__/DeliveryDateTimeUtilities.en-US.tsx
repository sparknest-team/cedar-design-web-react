import { useState } from "react";
import dayjs from "dayjs";
import { mergeValueWithTime } from "@cedar-design/ui-react/date/picker/utils";
import { getFormattedValue, isTimeRangeNextDay, isValidInputValue } from "@cedar-design/ui-react/time/picker/utils";

export default function DeliveryDateTimeUtilities() {
  const [date, setDate] = useState("2026-12-03");
  const [start, setStart] = useState("22:15");
  const [end, setEnd] = useState("05:45");
  const day = dayjs(date);
  const complete = Boolean(date && day.isValid() && isValidInputValue(start, "HH:mm") && isValidInputValue(end, "HH:mm"));
  const from = complete ? mergeValueWithTime(day, day, dayjs("2000-01-01T" + start)) : undefined;
  const through = complete ? mergeValueWithTime(day, day, dayjs("2000-01-01T" + end)) : undefined;
  const overnight = isTimeRangeNextDay(from, through);
  const endDate = overnight ? through?.add(1, "day") : through;

  return (
    <section aria-label="Combine overnight delivery dates and times" style={{ display: "grid", gap: 12, justifyItems: "start" }}>
      <label>Delivery date <input type="date" value={date} onChange={event => setDate(event.target.value)} /></label>
      <label>Start time <input type="time" value={start} onChange={event => setStart(event.target.value)} /></label>
      <label>End time <input type="time" value={end} onChange={event => setEnd(event.target.value)} /></label>
      <p>Delivery window <output>{complete ? getFormattedValue([from, endDate], "YYYY-MM-DD HH:mm")?.join(" / ") : "Enter a date and both times"}</output></p>
    </section>
  );
}
