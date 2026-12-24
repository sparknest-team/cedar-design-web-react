import { useState } from "react";
import type { CheckboxValue } from "@cedar-design/ui-react/checkbox";

const options = ["普通选项 1", "普通选项 2", "普通选项 3", "普通选项 4"];

export default function MaxChecked() {
  const [selected, setSelected] = useState<CheckboxValue[] | null>(["普通选项 1"]);
  return <CSpace direction="column" size="lg">
    <CCheckbox.Group max={2} value={selected} onValueChange={setSelected} options={options} />
    <CCheckbox.Group max={2} defaultValue={["1"]}>
      {["1", "2", "3", "4"].map(value => <CCheckbox key={value} value={value} disabled={value === "1"}>选项 {value}</CCheckbox>)}
    </CCheckbox.Group>
  </CSpace>;
}
