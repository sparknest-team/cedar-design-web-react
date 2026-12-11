import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function SwitchSearchPresentation() {
  const [submitted, setSubmitted] = useState("");
  const [alternate, setAlternate] = useState(false);
  const [keyword, setKeyword] = useState<string | null>("");
  const [history, setHistory] = useState(["Project A", "Device B"]);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "grid", gap: 8 }}>
        <label>
          <input type="checkbox" checked={alternate} onChange={event => setAlternate(event.target.checked)} />
          Use popup editing
        </label>
        <CSearch value={keyword} onValueChange={setKeyword} recentSearches={history}
          editMode={alternate ? "click" : "direct"}
          renderLabel={() => <strong>Resource</strong>} showAction actionText="Cancel"
          onCancel={() => setSubmitted("Canceled")}
          onSearch={result => { setHistory(result.recentSearches); setSubmitted(result.modelValue ?? ""); }} />
        <CSearch value={keyword} onValueChange={setKeyword} aria-label="Same resource keyword"
          searchButton buttonText="Find"
          renderButtonIcon={() => <span aria-hidden="true">⌕</span>} renderButtonContent={() => <strong>Find</strong>}
          onSearch={result => setSubmitted(result.modelValue ?? "")} />
        <output aria-live="polite">{submitted || "—"}</output>
      </div>
    </CConfigProvider>
  );
}
