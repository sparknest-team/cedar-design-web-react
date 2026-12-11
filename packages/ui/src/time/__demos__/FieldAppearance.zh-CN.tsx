import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;

export default function FieldAppearance() {
  const [value, setValue] = useState<TimeValue>("09:00");
  const [hint, setHint] = useState(false);
  const [error, setError] = useState(false);
  const [line, setLine] = useState(true);

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={hint} onValueChange={(checked) => setHint(checked === true)}>浮动提示</CCheckbox>
      <CCheckbox checked={error} onValueChange={(checked) => setError(checked === true)}>显式错误状态</CCheckbox>
      <CCheckbox checked={line} onValueChange={(checked) => setLine(checked === true)}>边框 / 底线</CCheckbox>
      <CTime
        aria-label="选择时间"
        value={value}
        onValueChange={setValue}
        format="HH:mm"
        variant="outline"
        placeholder="请选择时间"
        hint={hint}
        error={error}
        line={line}
        focusColor="#6750a4"
      />
      <output>{String(value ?? "")}</output>
    </CSpace>
  );
}
