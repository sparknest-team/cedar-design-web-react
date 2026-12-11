import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function PickupCalendar() {
  const [date, setDate] = useState(() => new Date(2026, 10, 30));
  return <CConfigProvider locale={cedarEnUS}>
    <CCalendar aria-label="Pickup date" value={date} onChange={setDate}
      panel panelWidth={320} style={{maxWidth: "100%"}} dayStartOfWeek={1} isWeek/>
    <output>Selected date · {date.toLocaleDateString("en-US")}</output>
  </CConfigProvider>;
}
