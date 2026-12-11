import { useRef, useState } from "react";
import type { CheckboxGroupInstance, CheckboxValue } from "@cedar-design/ui-react/checkbox";

const choices = [
  { code: "email", title: "邮件" },
  { code: "sms", title: "短信" },
  { code: "push", title: "应用推送" },
];

export default function BulkSelection() {
  const group = useRef<CheckboxGroupInstance>(null);
  const [value, setValue] = useState<CheckboxValue[]>([]);
  const [vertical, setVertical] = useState(false);

  return <div style={{ display: "grid", gap: 12 }}>
    <CCheckbox checked={vertical} onValueChange={next => setVertical(next === true)}>垂直布局</CCheckbox>
    <CCheckbox.Group ref={group} max={2} value={value} onValueChange={next => setValue(next ?? [])}
      orientation={vertical ? "vertical" : "horizontal"} options={choices}
      fieldNames={{ value: "code", label: "title" }} aria-label="最多选择两个渠道" />
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <CButton onClick={() => group.current?.checkAll()}>批量勾选</CButton>
      <CButton onClick={() => group.current?.inverseAll()}>反选</CButton>
    </div>
    <output aria-label="已选渠道">{JSON.stringify(value)}</output>
  </div>;
}
