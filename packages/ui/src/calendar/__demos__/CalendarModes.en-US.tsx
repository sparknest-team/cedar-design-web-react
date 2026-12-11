import { useState } from "react";
import type { CalendarMode } from "@cedar-design/ui-react/calendar";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CalendarModes() {
  const [mode, setMode] = useState<CalendarMode>("month");
  const [compact, setCompact] = useState(true);

  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{display: "flex", flexWrap: "wrap", gap: 12}}>
        <label>Calendar view{" "}
          <select value={mode} onChange={event => setMode(event.target.value === "year" ? "year" : "month")}>
            <option value="month">Month</option>
            <option value="year">Year</option>
          </select>
        </label>
        <label>
          <input type="checkbox" checked={compact} onChange={event => setCompact(event.target.checked)} />
          Compact panel
        </label>
      </div>
      <div role="region" aria-label="Calendar preview" tabIndex={compact ? undefined : 0}
        style={{maxWidth: "100%", overflowX: "auto"}}>
        <CCalendar aria-label="Inventory calendar" panel={compact} mode={mode}
          defaultValue={new Date(2024, 1, 29)} onModeChange={setMode}
          panelWidth={320} style={{maxWidth: "100%"}} />
      </div>
    </CConfigProvider>
  );
}
