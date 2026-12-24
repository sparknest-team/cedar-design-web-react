import { useState } from "react";

const data = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta" },
];

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<string | number | null>("a");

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
      <label>
        <CSwitch aria-label="Allow editing / search" value={editable} onValueChange={(next) => setEditable(next === true)} /> Allow editing / search
      </label>
      <CTreeSelect
        aria-label="Select node"
        editMode="direct"
        data={data}
        openTriggerTarget={target}
        filterable={editable}
        value={value}
        onValueChange={(next) => {
          if (typeof next === "string" || typeof next === "number" || next === null) setValue(next);
        }}
      />
      <p>Disable editing to copy existing text. In icon mode, editing does not open the panel.</p>
    </CSpace>
  );
}
