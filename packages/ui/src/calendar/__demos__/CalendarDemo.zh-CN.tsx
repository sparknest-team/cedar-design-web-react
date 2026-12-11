import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function PickupCalendar() {
  const [date, setDate] = useState(() => new Date(2026, 10, 30));
  return <CConfigProvider locale={cedarZhCN}>
    <CCalendar aria-label="取件日期" value={date} onChange={setDate}
      panel panelWidth={320} style={{maxWidth: "100%"}} dayStartOfWeek={1} isWeek/>
    <output>已选日期 · {date.toLocaleDateString("zh-CN")}</output>
  </CConfigProvider>;
}
