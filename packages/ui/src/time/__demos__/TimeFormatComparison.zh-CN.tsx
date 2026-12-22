import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

export default function TimeFormatComparison() {
  const [value, setValue] = useState<TimeModelValue>("09:30");
  const [valueSeconds, setValueSeconds] = useState<TimeModelValue>("09:30:20");
  const [literalValue, setLiteralValue] = useState<TimeModelValue>("Time 09:30");
  const [midnight, setMidnight] = useState<TimeModelValue>("12:00:00 am");
  const [noon, setNoon] = useState<TimeModelValue>("12:00:00 pm");

  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section style={{ minWidth: 0, maxWidth: "100%" }} data-comparison-scene="format">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>显示格式</h4>
        <CSpace direction="column">
          <CTime aria-label="时与分" value={value} onValueChange={setValue} format="HH:mm" style={{ width: "100%", maxWidth: 320 }} />
          <CTime aria-label="精确到秒" value={valueSeconds} onValueChange={setValueSeconds} format="HH:mm:ss" style={{ width: "100%", maxWidth: 320 }} />
          <CTime aria-label="含固定文字" value={literalValue} onValueChange={setLiteralValue} format="[Time] HH:mm" style={{ width: "100%", maxWidth: 320 }} />
        </CSpace>
      </section>
      <section style={{ minWidth: 0, maxWidth: "100%" }} data-comparison-scene="ampm">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>十二小时制</h4>
        <CSpace direction="column" size={12} style={{ width: "100%" }}>
          <p>12 AM 是午夜，12 PM 是中午。字段与面板联动展示。</p>
          <CTime aria-label="午夜 12 AM" value={midnight} onValueChange={setMidnight} use12Hours style={{ width: "100%", maxWidth: 360 }} />
          <CTime aria-label="中午 12 PM" value={noon} onValueChange={setNoon} use12Hours style={{ width: "100%", maxWidth: 360 }} />
          <CTimePicker value={noon ?? undefined} onValueChange={setNoon} use12Hours />
          <span>当前值: {String(midnight ?? "")}</span>
        </CSpace>
      </section>
    </div>
  );
}
