import { useState } from "react";
import type { RadioValue } from "@cedar-design/ui-react/radio";

const options = [{ label: "设备 A", value: "a" }, { label: "设备 B", value: "b" }];

export default function GroupState() {
  const [accepted, setAccepted] = useState<RadioValue | null>("a");
  const [proposed, setProposed] = useState<RadioValue | null>("");
  const [readOnly, setReadOnly] = useState(false);

  return <CSpace direction="column">
    <div>
      <p>非受控：default-value 只用于初始值</p>
      <CRadio.Group defaultValue="a" options={options} />
    </div>
    <div>
      <p>受控：父级接受更新 {accepted}</p>
      <CRadio.Group value={accepted} onValueChange={setAccepted} options={options} readOnly={readOnly} />
      <CButton size="sm" onClick={() => setReadOnly(previous => !previous)}>
        {readOnly ? "解除只读" : "设为只读"}
      </CButton>
    </div>
    <div>
      <p>父级拒绝更新：仅记录提议 {proposed}</p>
      <CRadio.Group value="" onValueChange={setProposed} options={options} />
    </div>
  </CSpace>;
}
