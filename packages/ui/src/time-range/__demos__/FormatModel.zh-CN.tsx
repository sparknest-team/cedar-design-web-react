import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function FormatModel() {
  const [range, setRange] = useState<TimeRangeModelValue>(() => [
    new Date(2026, 8, 23, 23, 30),
    new Date(2026, 8, 24, 0, 30).getTime(),
  ]);
  const [literal, setLiteral] = useState<TimeRangeModelValue>(["时间 09:30", "时间 18:00"]);

  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <p>Date 和时间戳按本地时间反显；选择后返回格式化字符串。</p>
      <CTimeRange
        value={range}
        onValueChange={setRange}
        editMode="direct"
        inputEditable
        format="hh:mm A"
        rangeGrouping="endpoint"
        showNextDay
        placeholder={["开始时间", "结束时间"]}
        style={{ width: "100%", maxWidth: 360 }}
      />
      <span>当前模型：<output>{range?.map((value) => (value instanceof Date ? value.toLocaleTimeString("zh-CN") : value)).join(" / ")}</output></span>
      <CTimeRange
        value={literal}
        onValueChange={setLiteral}
        editMode="direct"
        inputEditable
        format="[时间] HH:mm"
        placeholder={["带固定文字的开始时间", "带固定文字的结束时间"]}
        style={{ width: "100%", maxWidth: 360 }}
      />
      <span>固定文字格式：<output>{literal?.join(" / ")}</output></span>
    </CSpace>
  );
}
