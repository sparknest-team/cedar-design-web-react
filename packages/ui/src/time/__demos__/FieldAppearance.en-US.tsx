import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

export default function FieldAppearance() {
  const [value, setValue] = useState<TimeModelValue>("09:00");
  const [hint, setHint] = useState(false);
  const [error, setError] = useState(false);

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={hint} onValueChange={(checked) => setHint(checked === true)}>Floating hint</CCheckbox>
      <CCheckbox checked={error} onValueChange={(checked) => setError(checked === true)}>Explicit error state</CCheckbox>
      <CTime
        aria-label="Select time"
        value={value}
        onValueChange={setValue}
        format="HH:mm"
        variant="outline"
        placeholder="Select time"
        hint={hint}
        status={error ? "danger" : undefined}
      />
      <span>{String(value ?? "")}</span>
    </CSpace>
  );
}
