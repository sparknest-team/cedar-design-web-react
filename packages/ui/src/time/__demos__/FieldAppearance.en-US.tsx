import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;

export default function FieldAppearance() {
  const [value, setValue] = useState<TimeValue>("09:00");
  const [hint, setHint] = useState(false);
  const [error, setError] = useState(false);
  const [line, setLine] = useState(true);

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={hint} onValueChange={(checked) => setHint(checked === true)}>Floating hint</CCheckbox>
      <CCheckbox checked={error} onValueChange={(checked) => setError(checked === true)}>Explicit error state</CCheckbox>
      <CCheckbox checked={line} onValueChange={(checked) => setLine(checked === true)}>Border / underline</CCheckbox>
      <CTime
        aria-label="Choose time"
        value={value}
        onValueChange={setValue}
        format="HH:mm"
        variant="outline"
        placeholder="Choose time"
        hint={hint}
        error={error}
        line={line}
        focusColor="#6750a4"
      />
      <output>{String(value ?? "")}</output>
    </CSpace>
  );
}
