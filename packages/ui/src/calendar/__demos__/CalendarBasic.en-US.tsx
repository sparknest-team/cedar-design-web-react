import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const format = (value: Date) =>
  value.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });

export default function CalendarBasic() {
  const [value, setValue] = useState(() => new Date());

  return (
    <CConfigProvider locale={cedarEnUS}>
      <CCalendar value={value} onValueChange={setValue} />
      <p style={{ margin: "12px 0 0", color: "var(--c-sys-color-content-secondary)" }}>
        Current selection: {format(value)}
      </p>
    </CConfigProvider>
  );
}
