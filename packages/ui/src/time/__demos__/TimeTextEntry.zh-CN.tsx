import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;
type TimeRangeValue = (string | number | Date | undefined)[] | null | undefined;

export default function TimeTextEntry() {
  const [time, setTime] = useState<TimeValue>("09:00");
  const [range, setRange] = useState<TimeRangeValue>(["09:00", "10:00"]);
  const [editable, setEditable] = useState(true);
  const constraints = { format: "HH:mm", min: "08:00", max: "18:00" };

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={editable} onValueChange={(next) => setEditable(next === true)}>允许手输</CCheckbox>
      <p>按 Enter 或失焦提交，按 Escape 撤销。合法范围为 08:00–18:00。</p>
      <CTime {...constraints} aria-label="取件时间" editMode="direct"
        value={time} onValueChange={setTime} inputEditable={editable} clearable />
      <p>已保存的取件时间：<output aria-label="已保存的取件时间">{time === undefined || time === null ? "—" : String(time)}</output></p>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend>配送时段</legend>
        <CTimeRange {...constraints} editMode="direct" placeholder={["开始时间", "结束时间"]}
          value={range} onValueChange={setRange} inputEditable={editable} clearable />
        <p>已保存的配送时段：<output aria-label="已保存的配送时段">{range?.length ? range.join(" – ") : "—"}</output></p>
      </fieldset>
    </CSpace>
  );
}
