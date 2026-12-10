import { useId, useState } from "react";

const stateOptions = [
  { label: "Editable", value: "editable" },
  { label: "Read only", value: "readOnly" },
  { label: "Disabled", value: "disabled" },
];

export default function DateRangeReferenceState() {
  const id = useId();
  const [state, setState] = useState("readOnly");
  return (
    <CSpace direction="column" size={12}>
      <CSpace align="center">
        <span>Field state</span>
        <CSelect
          aria-label="Field state"
          value={state}
          options={stateOptions}
          clearable={false}
          style={{ width: 160 }}
          onValueChange={(next) => {
            if (typeof next === "string") setState(next);
          }}
        />
      </CSpace>
      <CForm layout="vertical">
        <CForm.Item label="Delivery dates" htmlFor={id} readOnly={state === "readOnly"} disabled={state === "disabled"}>
          <CDateRange id={id} editMode="click" openTriggerTarget="icon"
            defaultValue={["2026-12-10", "2026-12-15"]} />
        </CForm.Item>
      </CForm>
    </CSpace>
  );
}
