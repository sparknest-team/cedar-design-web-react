import { useId, useState } from "react";

export default function IconTriggerFieldLabel() {
  const id = useId();
  const [state, setState] = useState("readOnly");
  return (
    <section>
      <label>Field state{" "}
        <select value={state} onChange={event => setState(event.currentTarget.value)}>
          <option value="editable">Editable</option>
          <option value="readOnly">Read only</option>
          <option value="disabled">Disabled</option>
        </select>
      </label>
      <CForm layout="vertical">
        <CForm.Item label="Pickup point" htmlFor={id} readOnly={state === "readOnly"} disabled={state === "disabled"}>
          <CSelect id={id} editMode="click" openTriggerTarget="icon" defaultValue="north"
            options={[{ value: "north", label: "North warehouse" }, { value: "south", label: "South warehouse" }]} />
        </CForm.Item>
      </CForm>
    </section>
  );
}
