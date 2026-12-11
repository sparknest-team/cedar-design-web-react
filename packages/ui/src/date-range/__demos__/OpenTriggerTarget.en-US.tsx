import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<CalendarSelection>(["2026-10-27", "2026-10-28"]);

  return (
    <CSpace direction="column" size={12}>
      <CRadioGroup
        aria-label="Open trigger target"
        value={target}
        onValueChange={(next) => setTarget(next === "field" ? "field" : "icon")}
        options={[
          { label: "Whole field", value: "field" },
          { label: "Suffix icon only", value: "icon" },
        ]}
      />
      <CSpace align="center">
        <CSwitch aria-label="Allow editing / search" value={editable} onValueChange={(next) => setEditable(next === true)} />
        <span>Allow editing / search</span>
      </CSpace>
      <CDateRange
        aria-label="Delivery date range"
        placeholder={["Start date", "End date"]}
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
