import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CalendarCustomHeader() {
  const [value, setValue] = useState(() => new Date());

  return (
    <CConfigProvider locale={cedarEnUS}>
      <CCalendar
        value={value}
        onValueChange={setValue}
        renderHeader={({ year, month }) => (
          <span style={{ margin: "0 8px", color: "var(--c-sys-color-content-primary)", fontWeight: 600 }}>
            {new Date(year, month - 1, 1).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
            })}{" "}
            work calendar
          </span>
        )}
      />
    </CConfigProvider>
  );
}
