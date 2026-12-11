import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

const step = { hour: 1, minute: 15, second: 10 };

export default function TimeRangeSteps() {
  const [use12Hours, setUse12Hours] = useState(false);
  const [value, setValue] = useState<TimeRangeModelValue>(["09:30:00", "17:00:00"]);

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <p>小时步长 1，分钟步长 15，秒步长 10。</p>
      <CCheckbox checked={use12Hours} onValueChange={(next) => setUse12Hours(next === true)}>
        12 小时面板，模型仍为 HH:mm:ss
      </CCheckbox>
      <CTimeRange
        aria-label="配送时段"
        value={value}
        onValueChange={setValue}
        format="HH:mm:ss"
        use12Hours={use12Hours}
        step={step}
        style={{ width: "100%", maxWidth: 360 }}
      />
      <span><output aria-label="已保存范围">{value?.join(" / ")}</output></span>
    </CSpace>
  );
}
