import { useId, useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function SearchNativeForm() {
  const [submitted, setSubmitted] = useState("");
  const formId = useId();
  return (
    <CConfigProvider locale={cedarEnUS}>
      <form id={formId} onSubmit={event => {
        event.preventDefault();
        const entries = new FormData(event.currentTarget).getAll("ticket");
        setSubmitted(entries.join(", "));
      }}>
        <CSearch name="ticket" form={formId} label="Ticket keyword" defaultValue="R-218"
          recentSearches={["R-105", "R-218"]} />
        <CButton htmlType="submit">Submit form</CButton>
        <output aria-live="polite">{submitted || "—"}</output>
      </form>
    </CConfigProvider>
  );
}
