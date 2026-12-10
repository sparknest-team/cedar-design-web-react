import { useState } from "react";

export default function SwitchSearchPresentation() {
  const [submitted, setSubmitted] = useState("");
  const [alternate, setAlternate] = useState(false);
  const [keyword, setKeyword] = useState<string | null>("");
  const [history, setHistory] = useState(["工程 A", "设备 B"]);
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <label>
        <input type="checkbox" checked={alternate} onChange={event => setAlternate(event.target.checked)} />
        使用弹层编辑
      </label>
      <CSearch value={keyword} onValueChange={setKeyword} recentSearches={history}
        editMode={alternate ? "click" : "direct"}
        renderLabel={() => <strong>资源</strong>} showAction actionText="取消"
        onCancel={() => setSubmitted("已取消")}
        onSearch={result => { setHistory(result.recentSearches); setSubmitted(result.modelValue ?? ""); }} />
      <CSearch value={keyword} onValueChange={setKeyword} aria-label="同一资源关键词"
        searchButton buttonText="查找"
        renderButtonIcon={() => <span aria-hidden="true">⌕</span>} renderButtonContent={() => <strong>查找</strong>}
        onSearch={result => setSubmitted(result.modelValue ?? "")} />
      <output aria-live="polite">{submitted || "—"}</output>
    </div>
  );
}
