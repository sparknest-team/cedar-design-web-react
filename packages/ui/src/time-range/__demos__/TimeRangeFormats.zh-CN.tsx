import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function TimeRangeFormats() {
  const [range, setRange] = useState<TimeRangeModelValue>(["09:30", "18:00"]);
  const [literalRange, setLiteralRange] = useState<TimeRangeModelValue>(["时间 09:30", "时间 18:00"]);
  const [rangeSeconds, setRangeSeconds] = useState<TimeRangeModelValue>(["09:30:20", "18:00:00"]);
  const [overnight, setOvernight] = useState<TimeRangeModelValue>(["11:30:00 pm", "12:30:00 am"]);

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <section aria-label="显示格式">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>显示格式</h4>
        <CSpace direction="column">
          <CTimeRange value={range} onValueChange={setRange} format="HH:mm" style={{ width: "100%", maxWidth: 360 }} clearable />
          <CTimeRange value={literalRange} onValueChange={setLiteralRange} format="[时间] HH:mm" style={{ width: "100%", maxWidth: 360 }} clearable />
          <CTimeRange value={rangeSeconds} onValueChange={setRangeSeconds} format="HH:mm:ss" style={{ width: "100%", maxWidth: 360 }} clearable />
        </CSpace>
      </section>
      <section aria-label="十二小时制">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>十二小时制</h4>
        <CSpace direction="column" size={12} style={{ width: "100%" }}>
          <p>分别切换起止端的 AM/PM；12 AM 是午夜，12 PM 是中午。</p>
          <CTimeRange value={overnight} onValueChange={setOvernight} use12Hours showNextDay style={{ width: "100%", maxWidth: 360 }} />
          <span>当前值：<output aria-label="已保存的跨日时段">{overnight?.join(" / ")}</output></span>
        </CSpace>
      </section>
    </div>
  );
}
