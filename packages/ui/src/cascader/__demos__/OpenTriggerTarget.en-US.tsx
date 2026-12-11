import { useState } from "react";
import type { CascaderModel } from "@cedar-design/ui-react/cascader";

const options = [{ value: "a", label: "Alpha" }, { value: "b", label: "Beta" }];

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<CascaderModel | null | undefined>("a");
  return (
    <CSpace direction="column">
      <CRadioGroup value={target} onValueChange={next => setTarget(next === "field" ? "field" : "icon")}
        options={[{ label: "Whole field", value: "field" }, { label: "Suffix icon only", value: "icon" }]} />
      <label><CSwitch value={editable} onValueChange={next => setEditable(next === true)} /> Allow editing / search</label>
      <CCascader editMode="direct" openTriggerTarget={target} filterable={editable}
        options={options} value={value} onValueChange={setValue} />
      <p>Disable editing to copy existing text. In icon mode, editing does not open the panel.</p>
    </CSpace>
  );
}
