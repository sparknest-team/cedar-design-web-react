import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function SearchLoadingFeedback() {
  const [submitted, setSubmitted] = useState("");
  const [loading, setLoading] = useState(false);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div>
        <label>
          <input type="checkbox" checked={loading} onChange={event => setLoading(event.target.checked)} />
          Show loading state
        </label>
        <CSearch label="Ticket keyword" searchButton buttonText="Find" loading={loading}
          onSearch={result => setSubmitted(result.modelValue ?? "")} />
        <output aria-live="polite">{submitted || "—"}</output>
      </div>
    </CConfigProvider>
  );
}
