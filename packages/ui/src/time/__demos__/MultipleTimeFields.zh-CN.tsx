import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function MultipleTimeFields() {
  const [lastEvent, setLastEvent] = useState("—");
  const [readOnly, setReadOnly] = useState(false);
  const [start, setStart] = useState<TimeModelValue>("09:00:00");
  const [end, setEnd] = useState<TimeModelValue>("18:00:00");
  const [range, setRange] = useState<TimeRangeModelValue>(["09:00:00", "18:00:00"]);

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={readOnly} onValueChange={(next) => setReadOnly(next === true)}>
        只读字段仍可聚焦，但不能展开修改
      </CCheckbox>
      <CInput aria-label="备注" placeholder="在这里按 Enter，不会打开时间面板" />
      <small aria-live="polite">{lastEvent}</small>
      <div aria-live="polite">
        <div>开始模型: {start === undefined ? "undefined" : String(start)}</div>
        <div>结束模型: {end === undefined ? "undefined" : String(end)}</div>
        <div>范围模型: {range === undefined ? "undefined" : JSON.stringify(range)}</div>
      </div>
      <p>依次点击各个字段，之前的面板会关闭，不提交未确认草稿。</p>
      <CTime
        value={start}
        onValueChange={setStart}
        readOnly={readOnly}
        aria-label="开始时间"
        placeholder="开始时间"
        format="HH:mm:ss"
        onFocus={() => setLastEvent("start: focus")}
        onBlur={() => setLastEvent("start: blur")}
        style={{ width: "100%", maxWidth: 360 }}
      />
      <CTime
        value={end}
        onValueChange={setEnd}
        readOnly={readOnly}
        aria-label="结束时间"
        placeholder="结束时间"
        format="HH:mm:ss"
        onFocus={() => setLastEvent("end: focus")}
        onBlur={() => setLastEvent("end: blur")}
        style={{ width: "100%", maxWidth: 360 }}
      />
      <CTimeRange
        value={range}
        onValueChange={setRange}
        readOnly={readOnly}
        format="HH:mm:ss"
        onFocus={() => setLastEvent("range: focus")}
        onBlur={() => setLastEvent("range: blur")}
        style={{ width: "100%", maxWidth: 360 }}
      />
    </CSpace>
  );
}
