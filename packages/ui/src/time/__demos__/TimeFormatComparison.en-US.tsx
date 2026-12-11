import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;

export default function TimeFormatComparison() {
  const [minute, setMinute] = useState<TimeValue>("09:30");
  const [seconds, setSeconds] = useState<TimeValue>("09:30:20");
  const [literal, setLiteral] = useState<TimeValue>("Time 09:30");
  const [midnight, setMidnight] = useState<TimeValue>("12:00:00 am");
  const [noon, setNoon] = useState<TimeValue>("12:00:00 pm");

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <section aria-label="Display formats">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Display formats</h4>
        <CSpace direction="column">
          <CTime aria-label="Hours and minutes" value={minute} onValueChange={setMinute} format="HH:mm" style={{ width: "100%", maxWidth: 320 }} />
          <CTime aria-label="Hours, minutes, and seconds" value={seconds} onValueChange={setSeconds} format="HH:mm:ss" style={{ width: "100%", maxWidth: 320 }} />
          <CTime aria-label="Literal prefix" value={literal} onValueChange={setLiteral} format="[Time] HH:mm" style={{ width: "100%", maxWidth: 320 }} />
        </CSpace>
      </section>
      <section aria-label="12-hour clock">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>12-hour clock</h4>
        <CSpace direction="column" size={12} style={{ width: "100%" }}>
          <p>12 AM is midnight and 12 PM is noon. The noon field and panel share the same value.</p>
          <CTime aria-label="Midnight 12 AM" value={midnight} onValueChange={setMidnight} use12Hours style={{ width: "100%", maxWidth: 360 }} />
          <CTime aria-label="Noon 12 PM" value={noon} onValueChange={setNoon} use12Hours style={{ width: "100%", maxWidth: 360 }} />
          <CTimePicker value={noon ?? undefined} onValueChange={setNoon} use12Hours />
          <span>Current values: {String(midnight ?? "")} / {String(noon ?? "")}</span>
        </CSpace>
      </section>
    </div>
  );
}
