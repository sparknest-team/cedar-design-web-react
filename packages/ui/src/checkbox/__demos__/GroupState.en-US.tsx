import { useState } from "react";
import type { CheckboxValue } from "@cedar-design/ui-react/checkbox";

const options = [{ label: "Device A", value: "a" }, { label: "Device B", value: "b" }];

export default function GroupState() {
  const [accepted, setAccepted] = useState<CheckboxValue[] | null>(["a"]);
  const [proposed, setProposed] = useState<CheckboxValue[] | null>([]);
  const [readOnly, setReadOnly] = useState(false);

  return <CSpace direction="column">
    <div>
      <p>Uncontrolled: default-value sets the initial value only</p>
      <CCheckbox.Group defaultValue={["a"]} options={options} />
    </div>
    <div>
      <p>Controlled: parent accepts updates {JSON.stringify(accepted, null, 2)}</p>
      <CCheckbox.Group value={accepted} onValueChange={setAccepted} options={options} readOnly={readOnly} />
      <CButton size="sm" onClick={() => setReadOnly(previous => !previous)}>
        {readOnly ? "Unlock" : "Read only"}
      </CButton>
    </div>
    <div>
      <p>Parent rejects updates; proposals only {JSON.stringify(proposed, null, 2)}</p>
      <CCheckbox.Group value={[]} onValueChange={setProposed} options={options} />
    </div>
  </CSpace>;
}
