import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function AnnualStocktake() {
  const [selected, setSelected] = useState(() => new Date(2024, 1, 28));
  return <CConfigProvider locale={cedarEnUS}>
    <section>
      <p>● February 29 · Stocktake</p>
      <CCalendar aria-label="Annual inventory calendar" mode="year" modes={["year"]} value={selected}
        onChange={setSelected} dayStartOfWeek={1} isWeek
        renderHeader={({year}) => `Inventory · ${year}`}
        renderCell={({year, month, date}) => year === 2024 && month === 2 && date === 29
          ? <span title="Stocktake" style={{display:"block", position:"relative", width:4, height:4,
              margin:"-4px auto 0", borderRadius:"50%", background:"currentColor"}}/> : null}/>
      <output>Selected date · {selected.toLocaleDateString("en-US")}</output>
    </section>
  </CConfigProvider>;
}
