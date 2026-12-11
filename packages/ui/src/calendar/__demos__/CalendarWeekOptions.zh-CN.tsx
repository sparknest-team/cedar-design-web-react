import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CalendarWeekOptions() {
  const [monday, setMonday] = useState(false);
  const [showWeek, setShowWeek] = useState(false);

  return (
    <CConfigProvider locale={cedarZhCN}>
      <div style={{display: "flex", flexWrap: "wrap", gap: 12}}>
        <label>
          <input type="checkbox" checked={monday} onChange={event => setMonday(event.target.checked)} />
          周一开始
        </label>
        <label>
          <input type="checkbox" checked={showWeek} onChange={event => setShowWeek(event.target.checked)} />
          显示周序号
        </label>
      </div>
      <CCalendar aria-label="周序日历" panel panelWidth={320} style={{maxWidth: "100%"}}
        defaultValue={new Date(2024, 1, 29)} dayStartOfWeek={monday ? 1 : 0} isWeek={showWeek} />
    </CConfigProvider>
  );
}
