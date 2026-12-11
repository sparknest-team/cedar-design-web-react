import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;

export default function TimeFormats() {
  const [date, setDate] = useState<TimeValue>(() => new Date(2026, 8, 23, 13, 5, 9));
  const [timestamp, setTimestamp] = useState<TimeValue>(() => new Date(2026, 8, 23, 13, 5, 9).getTime());
  const [literal, setLiteral] = useState<TimeValue>("时间 09:30");

  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <p>Date 和时间戳按本地时间反显；选择后返回格式化字符串。</p>
      <CTime aria-label="日期对象" value={date} onValueChange={setDate}
        editMode="direct" inputEditable format="hh:mm A" style={{ width: "100%", maxWidth: 360 }} />
      <span>当前模型：<output aria-label="日期对象">{date instanceof Date ? date.toLocaleTimeString("zh-CN") : String(date ?? "")}</output></span>
      <CTime aria-label="毫秒时间戳" value={timestamp} onValueChange={setTimestamp}
        editMode="direct" inputEditable format="HH:mm:ss" style={{ width: "100%", maxWidth: 360 }} />
      <span>时间戳模型：<output aria-label="毫秒时间戳">{String(timestamp ?? "")}</output></span>
      <CTime aria-label="带固定文字的时刻" value={literal} onValueChange={setLiteral}
        editMode="direct" inputEditable format="[时间] HH:mm" style={{ width: "100%", maxWidth: 360 }} />
      <span>固定文字格式：<output aria-label="带固定文字的时刻">{String(literal ?? "")}</output></span>
    </CSpace>
  );
}
