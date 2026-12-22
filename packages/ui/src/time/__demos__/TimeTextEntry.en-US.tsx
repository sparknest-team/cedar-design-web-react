import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

export default function TimeTextEntry() {
  const [value, setValue] = useState<TimeModelValue>("09:00");
  const [editable, setEditable] = useState(true);

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={editable} onValueChange={(next) => setEditable(next === true)}>Allow typing</CCheckbox>
      <p>Press Enter or leave the field to submit, Esc to undo. Valid range: 08:00–18:00.</p>
      <CTime
        aria-label="Select time"
        value={value}
        onValueChange={setValue}
        inputEditable={editable}
        format="HH:mm"
        min="08:00"
        max="18:00"
        clearable
      />
      <span>{String(value ?? "")}</span>
    </CSpace>
  );
}
