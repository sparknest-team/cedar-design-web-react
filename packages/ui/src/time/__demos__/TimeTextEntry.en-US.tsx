import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;
type TimeRangeValue = (string | number | Date | undefined)[] | null | undefined;

export default function TimeTextEntry() {
  const [time, setTime] = useState<TimeValue>("09:00");
  const [range, setRange] = useState<TimeRangeValue>(["09:00", "10:00"]);
  const [editable, setEditable] = useState(true);
  const constraints = { format: "HH:mm", min: "08:00", max: "18:00" };

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={editable} onValueChange={(next) => setEditable(next === true)}>Allow typing a time</CCheckbox>
      <p>Press Enter or move focus away to save. Press Escape to cancel. Times from 08:00 to 18:00 are allowed.</p>
      <CTime {...constraints} aria-label="Pickup time" editMode="direct"
        value={time} onValueChange={setTime} inputEditable={editable} clearable />
      <p>Saved pickup time: <output aria-label="Saved pickup time">{time === undefined || time === null ? "—" : String(time)}</output></p>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend>Delivery window</legend>
        <CTimeRange {...constraints} editMode="direct" placeholder={["Start time", "End time"]}
          value={range} onValueChange={setRange} inputEditable={editable} clearable />
        <p>Saved delivery window: <output aria-label="Saved delivery window">{range?.length ? range.join(" – ") : "—"}</output></p>
      </fieldset>
    </CSpace>
  );
}
