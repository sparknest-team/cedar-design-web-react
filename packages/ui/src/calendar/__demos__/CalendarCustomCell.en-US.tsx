import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const dateFormat = new Intl.DateTimeFormat("en-US", {year: "numeric", month: "short", day: "numeric"});

export default function CalendarCustomCell() {
  const [selected, setSelected] = useState(() => new Date(2024, 1, 28));

  return (
    <CConfigProvider locale={cedarEnUS}>
      <p>February 29 is the stocktake date.</p>
      <CCalendar aria-label="Stocktake calendar" panel panelWidth={320} style={{maxWidth: "100%"}}
        value={selected} onChange={setSelected}
        renderCell={({year, month, date}) => year === 2024 && month === 2 && date === 29
          ? <span title="Stocktake" style={{display: "block", margin: "-4px auto 0",
            width: 5, height: 5, borderRadius: "50%", background: "var(--c-sys-color-content-danger)"}} />
          : null} />
      <p>Selected day <output>{dateFormat.format(selected)}</output></p>
    </CConfigProvider>
  );
}
