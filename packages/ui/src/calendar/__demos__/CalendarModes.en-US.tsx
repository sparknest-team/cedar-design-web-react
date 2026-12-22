import { useState } from "react";
import type { CalendarMode } from "@cedar-design/ui-react/calendar";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CalendarModes() {
  const [mode, setMode] = useState<CalendarMode>("month");
  const [compact, setCompact] = useState(true);

  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12}}>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Calendar view"
          value={mode}
          options={[
            { label: "Month", value: "month" },
            { label: "Year", value: "year" },
          ]}
          onValueChange={next => setMode(next === "year" ? "year" : "month")}
        />
        <CCheckbox checked={compact} onValueChange={checked => setCompact(checked === true)}>
          Compact panel
        </CCheckbox>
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
