import { useState } from "react";
import type { CheckboxValue } from "@cedar-design/ui-react/checkbox";

const options = [
  { id: false, name: "Boolean false" },
  { id: 0, name: "Number 0" },
  { id: "", name: "Empty string" },
  { id: "locked", name: "Read-only option", locked: true },
  { id: "disabled", name: "Disabled item", unavailable: true },
];
const renderedOptions = [{
  value: "render",
  label: (_data: unknown, checked: boolean) => <strong style={{ fontWeight: 600 }}>{checked ? "Selected" : "Render function label"}</strong>,
}];

export default function OptionData() {
  const [value, setValue] = useState<CheckboxValue[] | null>(["locked"]);
  return <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <p style={{ margin: 0 }}>Map fields and customize labels. Read-only fields are focusable. Disabled fields prevent interaction.</p>
    <CCheckbox.Group value={value} onValueChange={setValue} options={options} orientation="vertical"
      fieldNames={{ value: "id", label: "name", disabled: "unavailable", readonly: "locked" }}
      renderLabel={({ data, checked }) => <>{String(data.label)} {checked ? "✓" : ""}</>} />
    <p style={{ margin: 0 }}>Current value: {JSON.stringify(value)}</p>
    <CButton onClick={() => setValue([])}>Clear</CButton>
    <p style={{ margin: 0 }}>Labels also support render functions. Omit options uses the default slot. Pass [] keeps the group empty.</p>
    <CCheckbox.Group options={renderedOptions} />
  </section>;
}
