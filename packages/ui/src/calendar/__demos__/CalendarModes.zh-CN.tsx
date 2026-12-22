import { useState } from "react";
import type { CalendarMode } from "@cedar-design/ui-react/calendar";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CalendarModes() {
  const [mode, setMode] = useState<CalendarMode>("month");
  const [compact, setCompact] = useState(true);

  return (
    <CConfigProvider locale={cedarZhCN}>
      <div style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12}}>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="日历视图"
          value={mode}
          options={[
            { label: "月", value: "month" },
            { label: "年", value: "year" },
          ]}
          onValueChange={next => setMode(next === "year" ? "year" : "month")}
        />
        <CCheckbox checked={compact} onValueChange={checked => setCompact(checked === true)}>
          紧凑面板
        </CCheckbox>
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
