import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

const dateFormat = new Intl.DateTimeFormat("zh-CN", {year: "numeric", month: "short", day: "numeric"});

export default function CalendarCustomCell() {
  const [selected, setSelected] = useState(() => new Date(2024, 1, 28));

  return (
    <CConfigProvider locale={cedarZhCN}>
      <p>2 月 29 日为库存盘点日。</p>
      <CCalendar aria-label="盘点日历" panel panelWidth={320} style={{maxWidth: "100%"}}
        value={selected} onChange={setSelected}
        renderCell={({year, month, date}) => year === 2024 && month === 2 && date === 29
          ? <span title="盘点" style={{display: "block", margin: "-4px auto 0",
            width: 5, height: 5, borderRadius: "50%", background: "var(--c-sys-color-content-danger)"}} />
          : null} />
      <p>选中日期 <output>{dateFormat.format(selected)}</output></p>
    </CConfigProvider>
  );
}
