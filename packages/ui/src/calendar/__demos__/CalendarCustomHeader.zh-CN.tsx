import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CalendarCustomHeader() {
  const [value, setValue] = useState(() => new Date());

  return (
    <CConfigProvider locale={cedarZhCN}>
      <CCalendar
        value={value}
        onValueChange={setValue}
        renderHeader={({ year, month }) => (
          <span style={{ margin: "0 8px", color: "var(--c-sys-color-content-primary)", fontWeight: 600 }}>
            {year} 年 {month} 月工作日历
          </span>
        )}
      />
    </CConfigProvider>
  );
}
