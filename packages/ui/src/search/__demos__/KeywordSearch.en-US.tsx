import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function KeywordSearch() {
  const [submitted, setSubmitted] = useState("");
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div>
        <CSearch label="Ticket keyword" clearable
          placeholder="Enter a keyword and press Enter"
          onSearch={result => setSubmitted(result.modelValue ?? "")} />
        <output aria-live="polite">{submitted || "—"}</output>
      </div>
    </CConfigProvider>
  );
}
