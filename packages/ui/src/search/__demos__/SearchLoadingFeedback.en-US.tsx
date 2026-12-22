import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function SearchLoadingFeedback() {
  const [submitted, setSubmitted] = useState("");
  const [loading, setLoading] = useState(false);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div>
        <CCheckbox checked={loading} onValueChange={checked => setLoading(checked === true)}>
          Show loading state
        </CCheckbox>
        <CSearch label="Ticket keyword" searchButton buttonText="Find" loading={loading}
          onSearch={result => setSubmitted(result.modelValue ?? "")} />
        <output aria-live="polite">{submitted || "—"}</output>
      </div>
    </CConfigProvider>
  );
}
