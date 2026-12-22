import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function TimeRangeTextEntry() {
  const [value, setValue] = useState<TimeRangeModelValue>(["09:00", "10:00"]);
  const [editable, setEditable] = useState(true);

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={editable} onValueChange={(next) => setEditable(next === true)}>允许手输</CCheckbox>
      <p>回车或失焦提交，Esc 撤销。合法范围为 08:00–18:00。</p>
      <CTimeRange
        value={value}
        onValueChange={setValue}
        inputEditable={editable}
        format="HH:mm"
        min="08:00"
        max="18:00"
        clearable
      />
      <span>{value === undefined ? "undefined" : JSON.stringify(value)}</span>
    </CSpace>
  );
}
