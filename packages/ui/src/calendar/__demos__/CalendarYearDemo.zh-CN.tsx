import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function AnnualStocktake() {
  const [selected, setSelected] = useState(() => new Date(2024, 1, 28));
  return <CConfigProvider locale={cedarZhCN}>
    <section>
      <p>● 2 月 29 日 · 库存盘点</p>
      <CCalendar aria-label="年度库存日历" mode="year" modes={["year"]} value={selected}
        onChange={setSelected} dayStartOfWeek={1} isWeek
        renderHeader={({year}) => `${year} 年库存安排`}
        renderCell={({year, month, date}) => year === 2024 && month === 2 && date === 29
          ? <span title="盘点" style={{display:"block", position:"relative", width:4, height:4,
              margin:"-4px auto 0", borderRadius:"50%", background:"currentColor"}}/> : null}/>
      <output>已选日期 · {selected.toLocaleDateString("zh-CN")}</output>
    </section>
  </CConfigProvider>;
}
