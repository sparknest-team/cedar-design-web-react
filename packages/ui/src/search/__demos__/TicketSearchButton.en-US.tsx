import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function TicketSearchButton() {
  const [submitted, setSubmitted] = useState("");
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div>
        <CSearch label="Ticket records" searchButton buttonText="Find tickets"
          buttonProps={{ variant: "outline" }}
          onSearch={result => setSubmitted(result.modelValue ?? "")} />
        <output aria-live="polite">{submitted || "—"}</output>
      </div>
    </CConfigProvider>
  );
}
