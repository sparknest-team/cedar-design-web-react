import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function FormatModel() {
  const [value, setValue] = useState<TimeRangeModelValue>(() => [
    new Date(2026, 8, 23, 13, 5, 9),
    new Date(2026, 8, 23, 18, 30, 0).getTime(),
  ]);
  const [literal, setLiteral] = useState<TimeRangeModelValue>(["Time 09:30", "Time 18:00"]);

  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <p>Date 和时间戳按本地时间反显；选择后返回格式化字符串。</p>
      <CTimeRange
        value={value}
        onValueChange={setValue}
        format="hh:mm A"
        style={{ width: "100%", maxWidth: 360 }}
      />
      <span>当前模型: {value === undefined ? "undefined" : JSON.stringify(value)}</span>
      <CTimeRange
        value={literal}
        onValueChange={setLiteral}
        format="[Time] HH:mm"
        style={{ width: "100%", maxWidth: 360 }}
      />
      <span>固定文字格式: {literal === undefined ? "undefined" : JSON.stringify(literal)}</span>
    </CSpace>
  );
}
