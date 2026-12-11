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
        <CSwitch aria-label="区分大小写" value={caseSensitive} onValueChange={next => setCaseSensitive(next === true)} />
        <span>区分大小写</span>
      </CSpace>
      <CCascader value={value} onValueChange={setValue} options={options}
        caseSensitive={caseSensitive} filterable placeholder="输入 fruit、Fruit、apple 或 Apple" />
      <p>保留原有路径标签匹配。启用区分大小写后，输入 fruit 不匹配 Fruit。</p>
    </CSpace>
  );
}
