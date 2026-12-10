import { useId, useState } from "react";

export default function IconTriggerFieldLabel() {
  const id = useId();
  const [state, setState] = useState("readOnly");
  return (
    <section>
      <label>字段状态{" "}
        <select value={state} onChange={event => setState(event.currentTarget.value)}>
          <option value="editable">可编辑</option>
          <option value="readOnly">只读</option>
          <option value="disabled">禁用</option>
        </select>
      </label>
      <CForm layout="vertical">
        <CForm.Item label="取件地点" htmlFor={id} readOnly={state === "readOnly"} disabled={state === "disabled"}>
          <CSelect id={id} editMode="click" openTriggerTarget="icon" defaultValue="north"
            options={[{ value: "north", label: "北区仓库" }, { value: "south", label: "南区仓库" }]} />
        </CForm.Item>
      </CForm>
    </section>
  );
}
