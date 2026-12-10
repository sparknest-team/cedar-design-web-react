import { useState } from "react";

export default function SelectOpenTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState("a");
  return (
    <CSpace direction="column" align="stretch">
      <CRadioGroup
        value={target}
        onValueChange={(next) => setTarget(next === "field" ? "field" : "icon")}
        options={[
          { label: "Whole field", value: "field" },
          { label: "Suffix icon only", value: "icon" },
        ]}
      />
      <label>
        <CSwitch
          value={editable}
          onValueChange={(next) => setEditable(next === true)}
        />{" "}
        Allow editing / search
      </label>
      <CFormItem layout="vertical" hideLabel>
        <CSelect
          value={value}
          onValueChange={(next) =>
            setValue(typeof next === "string" ? next : "")
          }
          editMode="direct"
          openTriggerTarget={target}
          filterable={editable}
          options={[
            { value: "a", label: "Alpha" },
            { value: "b", label: "Beta" },
          ]}
          aria-label="Opening target example"
        />
      </CFormItem>
      <p>
        {" "}
        Disable editing to copy existing text. In icon mode, editing does not
        open the panel.{" "}
      </p>
    </CSpace>
  );
}
