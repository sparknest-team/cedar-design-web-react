import { useState } from "react";
import type { CalendarMode } from "@cedar-design/ui-react/calendar";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CalendarModes() {
  const [value, setValue] = useState(() => new Date());
  const [mode, setMode] = useState<CalendarMode>("month");

  return (
    <CConfigProvider locale={cedarZhCN}>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="日历视图"
        value={mode}
        options={[
          { label: "月视图", value: "month" },
          { label: "年视图", value: "year" },
        ]}
        onValueChange={(next) => setMode(next === "year" ? "year" : "month")}
      />
      <CCalendar
        value={value}
        onValueChange={setValue}
        mode={mode}
        onModeChange={setMode}
        modes={["month", "year"]}
        style={{ marginTop: 12 }}
      />
    </CConfigProvider>
  );
}
