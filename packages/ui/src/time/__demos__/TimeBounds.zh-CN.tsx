import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

export default function TimeBounds() {
  const [value, setValue] = useState<TimeModelValue>("10:30:38");
  const [narrow, setNarrow] = useState(false);
  const min = narrow ? "10:30:40" : "10:30:38";

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <p>包含边界：10:30:38–10:31:02。收紧边界不会改写已有模型，但越界值无法确认。</p>
      <CCheckbox checked={narrow} onValueChange={(next) => setNarrow(next === true)}>
        将下限调整为 10:30:40
      </CCheckbox>
      <CTime
        aria-label="时间字段"
        value={value}
        onValueChange={setValue}
        format="HH:mm:ss"
        min={min}
        max="10:31:02"
      />
      <CTimePicker
        value={value ?? undefined}
        onValueChange={setValue}
        format="HH:mm:ss"
        min={min}
        max="10:31:02"
      />
      <span>{String(value ?? "")}</span>
    </CSpace>
  );
}
