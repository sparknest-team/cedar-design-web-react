import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<TimeRangeModelValue>(["09:30:00", "10:30:00"]);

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
        <CSwitch value={editable} onValueChange={(next) => setEditable(next === true)} />
        <span>Allow editing / search</span>
      </label>
      <CTimeRange
        value={value}
        onValueChange={setValue}
        editMode="direct"
        openTriggerTarget={target}
        inputEditable={editable}
      />
      <p>Disable editing to copy existing text. In icon mode, editing does not open the panel.</p>
    </CSpace>
  );
}
