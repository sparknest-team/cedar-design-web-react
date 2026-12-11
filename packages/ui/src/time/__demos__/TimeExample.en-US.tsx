import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;

export default function TimeExample() {
  const [value, setValue] = useState<TimeValue>("09:30:00");

  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap align="flex-start" size={24}>
        <section>
          <h4 style={{ margin: "0 0 8px" }}>Time</h4>
          <CTime aria-label="Select time" value={value} onValueChange={setValue} format="HH:mm:ss" style={{ width: 200 }} />
        </section>
        <section>
          <h4 style={{ margin: "0 0 8px" }}>TimePicker</h4>
          <CTimePicker value={value ?? undefined} onValueChange={setValue} format="HH:mm:ss" />
        </section>
      </CSpace>
      <p><code>value: {value === undefined ? "undefined" : String(value)}</code></p>
    </CSpace>
  );
}
