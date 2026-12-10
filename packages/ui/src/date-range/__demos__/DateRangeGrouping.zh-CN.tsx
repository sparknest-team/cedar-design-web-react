import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeGrouping() {
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  const [withTime, setWithTime] = useState(false);
  const [dates, setDates] = useState<CalendarSelection>(["2026-12-02", "2026-12-05"]);
  const [times, setTimes] = useState<CalendarSelection>(["2026-12-02 09:00:00", "2026-12-05 18:00:00"]);
  const range = {
    rangeGrouping: grouping,
    showTime: withTime,
    value: withTime ? times : dates,
    onValueChange: withTime ? setTimes : setDates,
  };
  return <div style={{display:"grid", gridTemplateColumns:"minmax(0, 1fr)", justifyItems:"start", gap:12, maxWidth:"100%"}}>
    <div>
      <CButton size="sm" variant={grouping === "endpoint" ? "tonal" : "text"}
        aria-pressed={grouping === "endpoint"} onClick={() => setGrouping("endpoint")}>按起止</CButton>
      <CButton size="sm" variant={grouping === "part" ? "tonal" : "text"}
        aria-pressed={grouping === "part"} onClick={() => setGrouping("part")}>依次选起止</CButton>
    </div>
    <CCheckbox checked={withTime} onValueChange={checked => setWithTime(checked === true)}>包含时间</CCheckbox>
    <CDateRange key={withTime ? "time-field" : "date-field"} {...range} placeholder={["开始日期", "结束日期"]}/>
    <CDateRangePicker key={withTime ? "time-panel" : "date-panel"} {...range}/>
  </div>;
}
