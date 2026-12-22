import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

export default function FormatModel() {
  const [value, setValue] = useState<TimeModelValue>(() => new Date(2026, 8, 23, 13, 5, 9));
  const [timestamp, setTimestamp] = useState<TimeModelValue>(() => new Date(2026, 8, 23, 13, 5, 9).getTime());
  const [literal, setLiteral] = useState<TimeModelValue>("Time 09:30");

  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <p>Date 和时间戳按本地时间反显；选择后返回格式化字符串。</p>
      <CTime aria-label="日期对象" value={value} onValueChange={setValue} format="hh:mm A" style={{ width: "100%", maxWidth: 360 }} />
      <span>当前模型: {String(value ?? "")}</span>
      <CTime aria-label="毫秒时间戳" value={timestamp} onValueChange={setTimestamp} format="HH:mm:ss" style={{ width: "100%", maxWidth: 360 }} />
      <span>时间戳模型: {String(timestamp ?? "")}</span>
      <CTime aria-label="固定文字格式" value={literal} onValueChange={setLiteral} format="[Time] HH:mm" style={{ width: "100%", maxWidth: 360 }} />
      <span>固定文字格式: {String(literal ?? "")}</span>
    </CSpace>
  );
}
