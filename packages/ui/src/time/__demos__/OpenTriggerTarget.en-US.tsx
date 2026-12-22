import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<TimeModelValue>("09:30:00");

  return (
    <CSpace direction="column">
      <CRadioGroup
        aria-label="Panel trigger"
        value={target}
        onValueChange={(next) => setTarget(next === "field" ? "field" : "icon")}
        options={[
          { label: "Whole field", value: "field" },
          { label: "Suffix icon only", value: "icon" },
        ]}
      />
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <CSwitch aria-label="Allow editing / search" value={editable} onValueChange={(next) => setEditable(next === true)} />
        <span>Allow editing / search</span>
      </label>
      <CTime
        aria-label="Select time"
        editMode="direct"
        openTriggerTarget={target}
        inputEditable={editable}
        value={value}
        onValueChange={setValue}
      />
      <p>Disable editing to copy existing text. In icon mode, editing does not open the panel.</p>
    </CSpace>
  );
}
