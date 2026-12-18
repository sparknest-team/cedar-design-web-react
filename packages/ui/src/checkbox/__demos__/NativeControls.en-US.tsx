import { useState } from "react";
import type { CheckboxValue } from "@cedar-design/ui-react/checkbox";

export default function NativeControls() {
  const [value, setValue] = useState(false);
  const [choices, setChoices] = useState<CheckboxValue[] | null>(["read"]);

  return <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
    <p style={{ margin: 0 }}>Press Tab focus, then press Space or Enter to toggle. Disabled items are skipped and read-only items can receive focus.</p>
    <CCheckbox name="agreement" checked={value} onValueChange={next => setValue(next === true)}>
      Accept agreement: {value ? "Accepted" : "Not accepted"}
    </CCheckbox>
    <CCheckbox indeterminate aria-label="Partially selected" />
    <CCheckbox defaultChecked readOnly>Readonly checked</CCheckbox>
    <CCheckbox disabled>Disabled</CCheckbox>
    <CCheckbox status="danger">Error state</CCheckbox>
    <CCheckbox.Group name="permissions" aria-label="Permissions" max={2} value={choices} onValueChange={setChoices}
      options={[
        { label: "Read", value: "read" },
        { label: "Edit", value: "edit" },
        { label: "Admin", value: "admin" },
      ]} />
    <p style={{ margin: 0 }}>Select up to two items: {choices?.join(", ")}</p>
  </div>;
}
