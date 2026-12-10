import { useState } from "react";

const fields = [
  { value: "key", label: "编号" },
  { value: "summary", label: "标题" },
];

export default function ControlledSearchCriteria() {
  const [submitted, setSubmitted] = useState("");
  const [locked, setLocked] = useState(true);
  const [field, setField] = useState("key");
  const [model, setModel] = useState<Record<string, unknown>>({ key: "R-218" });
  return (
    <div>
      <label>
        <input type="checkbox" checked={locked} onChange={event => setLocked(event.target.checked)} />
        保持当前搜索字段
      </label>
      <CSearch aria-label="工单关键词" modelField={field} fields={fields}
        model={model} onModelFieldChange={next => { if (!locked) setField(next); }}
        onModelChange={next => { if (!locked) setModel(next); }} searchButton buttonText="查找"
        onSearch={result => setSubmitted(`${result.modelField}: ${result.modelValue}`)} />
      <output aria-live="polite">{submitted || "—"}</output>
    </div>
  );
}
