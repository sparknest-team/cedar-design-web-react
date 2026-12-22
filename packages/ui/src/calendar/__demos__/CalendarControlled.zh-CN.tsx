import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

const dateFormat = new Intl.DateTimeFormat("zh-CN", {year: "numeric", month: "short", day: "numeric"});

export default function CalendarControlled() {
  const [value, setValue] = useState(() => new Date(2024, 1, 29));
  const [lastSelection, setLastSelection] = useState("");
  const [lastPanel, setLastPanel] = useState("");
  const [allowSelect, setAllowSelect] = useState(true);

  return (
    <CConfigProvider locale={cedarZhCN}>
      <div style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12}}>
        <CButton size="sm" onClick={() => setValue(new Date(2024, 5, 3))}>
          设为 2024 年 6 月 3 日
        </CButton>
        <CCheckbox checked={allowSelect} onValueChange={checked => setAllowSelect(checked === true)}>
          允许选择日期
        </CCheckbox>
      </div>
      <CCalendar aria-label="受控日历" panel panelWidth={320} style={{maxWidth: "100%"}}
        value={value} allowSelect={allowSelect}
        onChange={next => { setValue(next); setLastSelection(dateFormat.format(next)); }}
        onPanelChange={next => setLastPanel(dateFormat.format(next))} />
      <p>选中日期 <output aria-label="选中日期">{dateFormat.format(value)}</output></p>
      <p>选择事件 <output aria-label="选择事件">{lastSelection || "—"}</output></p>
      <p>翻页事件 <output aria-label="翻页事件">{lastPanel || "—"}</output></p>
    </CConfigProvider>
  );
}
