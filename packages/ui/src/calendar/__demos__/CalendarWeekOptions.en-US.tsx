import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CalendarWeekOptions() {
  const [monday, setMonday] = useState(false);
  const [showWeek, setShowWeek] = useState(false);

  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{display: "flex", flexWrap: "wrap", gap: 12}}>
        <label>
          <input type="checkbox" checked={monday} onChange={event => setMonday(event.target.checked)} />
          Start on Monday
        </label>
        <label>
          <input type="checkbox" checked={showWeek} onChange={event => setShowWeek(event.target.checked)} />
          Show week numbers
        </label>
      </div>
      <CCalendar aria-label="Weekly calendar" panel panelWidth={320} style={{maxWidth: "100%"}}
        defaultValue={new Date(2024, 1, 29)} dayStartOfWeek={monday ? 1 : 0} isWeek={showWeek} />
    </CConfigProvider>
  );
}
