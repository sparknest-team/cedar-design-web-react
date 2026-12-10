import { useState } from "react";
import type { RadioValue } from "@cedar-design/ui-react/radio";

const options = [{ label: "Device A", value: "a" }, { label: "Device B", value: "b" }];

export default function GroupState() {
  const [accepted, setAccepted] = useState<RadioValue | null>("a");
  const [proposed, setProposed] = useState<RadioValue | null>("");
  const [readOnly, setReadOnly] = useState(false);

  return <CSpace direction="column">
    <div>
      <p>Uncontrolled: default-value sets the initial value only</p>
      <CRadio.Group defaultValue="a" options={options} />
    </div>
    <div>
      <p>Controlled: parent accepts updates {accepted}</p>
      <CRadio.Group value={accepted} onValueChange={setAccepted} options={options} readOnly={readOnly} />
      <CButton size="sm" onClick={() => setReadOnly(previous => !previous)}>
        {readOnly ? "Unlock" : "Read only"}
      </CButton>
    </div>
    <div>
      <p>Parent rejects updates; proposals only {proposed}</p>
      <CRadio.Group value="" onValueChange={setProposed} options={options} />
    </div>
  </CSpace>;
}
