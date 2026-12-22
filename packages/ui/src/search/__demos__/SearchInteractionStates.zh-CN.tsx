import { useState } from "react";

export default function SearchInteractionStates() {
  const [submitted, setSubmitted] = useState("");
  const [state, setState] = useState("normal");
  return (
    <div>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="字段状态"
        value={state}
        options={[
          { label: "可编辑", value: "normal" },
          { label: "禁用", value: "disabled" },
          { label: "只读", value: "readonly" },
          { label: "阅读", value: "reading" },
        ]}
        onValueChange={next => setState(String(next))}
      />
      <CSearch ariaLabel="资源关键词" readPretty={state === "reading"}
        disabled={state === "disabled"} readOnly={state === "readonly"} defaultValue="设备 B"
        renderRead={({ text }) => <strong>当前关键词: {text || "—"}</strong>}
        searchButton buttonText="查询" onSearch={result => setSubmitted(result.modelValue ?? "")} />
      <output aria-live="polite">{submitted || "—"}</output>
    </div>
  );
}
