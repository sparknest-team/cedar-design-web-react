import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;

export default function TimeFormatComparison() {
  const [minute, setMinute] = useState<TimeValue>("09:30");
  const [seconds, setSeconds] = useState<TimeValue>("09:30:20");
  const [literal, setLiteral] = useState<TimeValue>("时间 09:30");
  const [midnight, setMidnight] = useState<TimeValue>("12:00:00 am");
  const [noon, setNoon] = useState<TimeValue>("12:00:00 pm");

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <section aria-label="显示格式">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>显示格式</h4>
        <CSpace direction="column">
          <CTime aria-label="时与分" value={minute} onValueChange={setMinute} format="HH:mm" style={{ width: "100%", maxWidth: 320 }} />
          <CTime aria-label="精确到秒" value={seconds} onValueChange={setSeconds} format="HH:mm:ss" style={{ width: "100%", maxWidth: 320 }} />
          <CTime aria-label="含固定文字" value={literal} onValueChange={setLiteral} format="[时间] HH:mm" style={{ width: "100%", maxWidth: 320 }} />
        </CSpace>
      </section>
      <section aria-label="十二小时制">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>十二小时制</h4>
        <CSpace direction="column" size={12} style={{ width: "100%" }}>
          <p>12 AM 是午夜，12 PM 是中午。字段与面板联动展示。</p>
          <CTime aria-label="午夜 12 AM" value={midnight} onValueChange={setMidnight} use12Hours style={{ width: "100%", maxWidth: 360 }} />
          <CTime aria-label="中午 12 PM" value={noon} onValueChange={setNoon} use12Hours style={{ width: "100%", maxWidth: 360 }} />
          <CTimePicker value={noon ?? undefined} onValueChange={setNoon} use12Hours />
          <span>当前值：{String(midnight ?? "")} / {String(noon ?? "")}</span>
        </CSpace>
      </section>
    </div>
  );
}
