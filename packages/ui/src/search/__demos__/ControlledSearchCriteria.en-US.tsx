import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const fields = [
  { value: "key", label: "Ticket ID" },
  { value: "summary", label: "Title" },
];

export default function ControlledSearchCriteria() {
  const [submitted, setSubmitted] = useState("");
  const [locked, setLocked] = useState(true);
  const [field, setField] = useState("key");
  const [model, setModel] = useState<Record<string, unknown>>({ key: "R-218" });
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div>
        <label>
          <input type="checkbox" checked={locked} onChange={event => setLocked(event.target.checked)} />
          Keep current criterion
        </label>
        <CSearch aria-label="Ticket keyword" modelField={field} fields={fields}
          model={model} onModelFieldChange={next => { if (!locked) setField(next); }}
          onModelChange={next => { if (!locked) setModel(next); }} searchButton buttonText="Find"
          onSearch={result => setSubmitted(`${result.modelField}: ${result.modelValue}`)} />
        <output aria-live="polite">{submitted || "—"}</output>
      </div>
    </CConfigProvider>
  );
}
