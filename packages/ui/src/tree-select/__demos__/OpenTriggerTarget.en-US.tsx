import { useState } from "react";

const data = [
  {
    value: "trunk-0",
    label: "Trunk 0-0",
    children: [
      { value: "leaf-1", label: "Leaf 0-0-1" },
      { value: "leaf-2", label: "Leaf 0-0-2" },
    ],
  },
];

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<string | number | null>("leaf-1");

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
      <p style={{ margin: 0 }}>Disable editing to copy existing text. In icon mode, editing does not open the panel.</p>
    </CSpace>
  );
}
