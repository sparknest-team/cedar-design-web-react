import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<TimeRangeModelValue>(["09:30", "17:30"]);

  return (
    <CSpace direction="column" size={12}>
      <CRadioGroup
        aria-label="Panel trigger"
        value={target}
        onValueChange={(next) => setTarget(next === "field" ? "field" : "icon")}
        options={[
          { label: "Whole field", value: "field" },
          { label: "Suffix icon only", value: "icon" },
        ]}
      />
      <CSpace align="center">
        <CSwitch aria-label="Allow editing" value={editable} onValueChange={(next) => setEditable(next === true)} />
        <span>Allow editing</span>
      </CSpace>
      <CTimeRange
        placeholder={["Start", "End"]}
        editMode="direct"
        openTriggerTarget={target}
        inputEditable={editable}
        value={value}
        onValueChange={setValue}
        clearable={false}
        format="HH:mm"
      />
      <p>Turn editing off to select and copy the current text. In icon-only mode, clicking the input does not open the panel; click the icon or press Arrow Down.</p>
    </CSpace>
  );
}
