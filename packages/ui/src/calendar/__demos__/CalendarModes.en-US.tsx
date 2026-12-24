import { useState } from "react";
import type { CalendarMode } from "@cedar-design/ui-react/calendar";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CalendarModes() {
  const [value, setValue] = useState(() => new Date());
  const [mode, setMode] = useState<CalendarMode>("month");

  return (
    <CConfigProvider locale={cedarEnUS}>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="Calendar view"
        value={mode}
        options={[
          { label: "Month view", value: "month" },
          { label: "Year view", value: "year" },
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
