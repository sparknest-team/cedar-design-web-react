import { useState } from "react";

export default function Events() {
  const [value, setValue] = useState(false);
  const [events, setEvents] = useState<string[]>([]);
  function record(name: string) {
    setEvents(previous => [...previous.slice(-7), name]);
  }

  return <>
    <p>Use Tab to focus, then Space or Enter to toggle.</p>
    <CSwitch size="md" aria-label="Event sequence" value={value}
      onFocus={() => record("focus")} onBlur={() => record("blur")} onClick={() => record("click")}
      onChange={(next) => {
          setValue(next === true); record("update: " + String(next));
          record("change: " + String(next));
        }} />
    <p aria-live="polite">{events.join(" → ") || "No events yet"}</p>
    <CButton onClick={() => setEvents([])}>Clear events</CButton>
  </>;
}
