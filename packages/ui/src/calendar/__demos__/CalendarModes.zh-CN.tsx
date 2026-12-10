import { useState } from "react";
import type { CalendarMode } from "@cedar-design/ui-react/calendar";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CalendarModes() {
  const [mode, setMode] = useState<CalendarMode>("month");
  const [compact, setCompact] = useState(true);

  return (
    <CConfigProvider locale={cedarZhCN}>
      <div style={{display: "flex", flexWrap: "wrap", gap: 12}}>
        <label>日历视图{" "}
          <select value={mode} onChange={event => setMode(event.target.value === "year" ? "year" : "month")}>
            <option value="month">月</option>
            <option value="year">年</option>
          </select>
        </label>
        <label>
          <input type="checkbox" checked={compact} onChange={event => setCompact(event.target.checked)} />
          紧凑面板
        </label>
      </div>
      <div role="region" aria-label="日历预览" tabIndex={compact ? undefined : 0}
        style={{maxWidth: "100%", overflowX: "auto"}}>
        <CCalendar aria-label="库存日历" panel={compact} mode={mode}
          defaultValue={new Date(2024, 1, 29)} onModeChange={setMode}
          panelWidth={320} style={{maxWidth: "100%"}} />
      </div>
    </CConfigProvider>
  );
}
