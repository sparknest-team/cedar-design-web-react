import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<CalendarSelection>("2026-10-27");

  return (
    <CSpace direction="column" size={12}>
      <CRadioGroup
        aria-label="Panel trigger"
        value={target}
        onValueChange={(next) => setTarget(next === "field" ? "field" : "icon")}
        options={[
          { label: "Whole field", value: "field" },
          { label: "Icon only", value: "icon" },
        ]}
      />
      <CSpace align="center">
        <CSwitch aria-label="Allow editing" value={editable} onValueChange={(next) => setEditable(next === true)} />
        <span>Allow editing</span>
      </CSpace>
      <CDate
        aria-label="Delivery date"
        placeholder="Delivery date"
        editMode="direct"
        openTriggerTarget={target}
        inputEditable={editable}
        value={value}
        onValueChange={setValue}
      />
      <p>Turn editing off to select and copy the current text. In icon-only mode, click the icon or press Arrow Down in the input to open the panel.</p>
    </CSpace>
  );
}
