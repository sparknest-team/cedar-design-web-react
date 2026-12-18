import { useState } from "react";
import type { CascaderModel } from "@cedar-design/ui-react/cascader";

const options = [{
  label: "华东", value: "east",
  children: [{ label: "上海", value: "shanghai" }, { label: "杭州", value: "hangzhou" }],
}];

export default function InteractiveStates() {
  const [value, setValue] = useState<CascaderModel | null | undefined>("shanghai");
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [error, setError] = useState(false);
  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>disabled</CCheckbox>
        <CCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>readonly</CCheckbox>
        <CCheckbox checked={error} onValueChange={next => setError(next === true)}>error</CCheckbox>
      </CSpace>
      <CCascader clearable options={options} value={value} onValueChange={setValue}
        disabled={disabled} readOnly={readOnly} status={error ? "danger" : undefined} />
    </CSpace>
  );
}
