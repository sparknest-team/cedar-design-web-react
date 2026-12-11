import { useState } from "react";
import type { CheckboxValue } from "@cedar-design/ui-react/checkbox";

export default function Indeterminate() {
  const [selected, setSelected] = useState<CheckboxValue[]>([]);
  const all = selected.length === 3;
  const mixed = selected.length > 0 && !all;
  return <CSpace direction="column">
    <CCheckbox checked={all} indeterminate={mixed}
      onValueChange={next => setSelected(next === true ? ["1", "2", "3"] : [])}>
      Check All
    </CCheckbox>
    <CCheckbox.Group value={selected} onValueChange={next => setSelected(next ?? [])}>
      {["1", "2", "3"].map(value => <CCheckbox key={value} value={value}>Option {value}</CCheckbox>)}
    </CCheckbox.Group>
  </CSpace>;
}
