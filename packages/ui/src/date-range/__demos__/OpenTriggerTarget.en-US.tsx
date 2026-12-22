import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<CalendarSelection>(["2026-10-27", "2026-10-28"]);

  return (
    <CSpace direction="column">
      <CRadioGroup
        aria-label="Open trigger target"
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
      <CDateRange
        aria-label="Select date range"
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
