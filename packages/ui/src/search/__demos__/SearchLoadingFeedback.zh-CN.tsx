import { useState } from "react";

export default function SearchLoadingFeedback() {
  const [submitted, setSubmitted] = useState("");
  const [loading, setLoading] = useState(false);
  return (
    <div>
      <CCheckbox checked={loading} onValueChange={checked => setLoading(checked === true)}>
        显示加载状态
      </CCheckbox>
      <CSearch label="工单关键词" searchButton buttonText="查找" loading={loading}
        onSearch={result => setSubmitted(result.modelValue ?? "")} />
      <output aria-live="polite">{submitted || "—"}</output>
    </div>
  );
}
