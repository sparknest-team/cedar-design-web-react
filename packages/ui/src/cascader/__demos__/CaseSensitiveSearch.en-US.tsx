import { useState } from "react";
import type { CascaderModel } from "@cedar-design/ui-react/cascader";

const options = [
  { value: "fruit", label: "Fruit", children: [{ value: "apple", label: "Apple" }] },
];

export default function CaseSensitiveSearch() {
  const [value, setValue] = useState<CascaderModel | null | undefined>([]);
  const [caseSensitive, setCaseSensitive] = useState(false);
  return (
    <CSpace direction="column">
      <CSpace>
        <CSwitch aria-label="Match case" value={caseSensitive} onValueChange={next => setCaseSensitive(next === true)} />
        <span>Match case</span>
      </CSpace>
      <CCascader value={value} onValueChange={setValue} options={options}
        caseSensitive={caseSensitive} filterable placeholder="Input fruit, Fruit, apple or Apple" />
      <p>Retains path label matching. With case sensitivity enabled, entering fruit does not match Fruit.</p>
    </CSpace>
  );
}
