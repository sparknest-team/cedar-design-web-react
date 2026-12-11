import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function FieldAppearance() {
  const [value, setValue] = useState<TimeRangeModelValue>(["09:00", "18:00"]);
  const [hint, setHint] = useState(false);
  const [error, setError] = useState(false);
  const [line, setLine] = useState(true);

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={hint} onValueChange={(checked) => setHint(checked === true)}>浮动提示</CCheckbox>
      <CCheckbox checked={error} onValueChange={(checked) => setError(checked === true)}>显式错误状态</CCheckbox>
      <CCheckbox checked={line} onValueChange={(checked) => setLine(checked === true)}>边框 / 底线</CCheckbox>
      <CTimeRange
        value={value}
        onValueChange={setValue}
        format="HH:mm"
        variant="outline"
        placeholder={["开始时间", "结束时间"]}
        hint={hint}
        error={error}
        line={line}
        focusColor="#6750a4"
        separator=" → "
      />
      <span>{value?.join(" → ")}</span>
    </CSpace>
  );
}
