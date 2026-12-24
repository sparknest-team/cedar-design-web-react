import { useState } from "react";
import type { SearchResult } from "@cedar-design/ui-react/search";

const fields = [
  { value: "name", label: "Device name", placeholder: "Enter name" },
  { value: "id", label: "Device ID", placeholder: "Enter ID" },
];

export default function ControlledSearchCriteria() {
  const [field, setField] = useState("name");
  const [model, setModel] = useState<Record<string, unknown>>({
    name: "Device A",
    tenant: "demo",
  });
  const [accepted, setAccepted] = useState(true);
  const [history, setHistory] = useState(["Device A", "42"]);
  const [result, setResult] = useState<SearchResult>();

  function updateModel(proposal: Record<string, unknown>) {
    if (accepted) setModel(proposal);
  }

  function updateField(proposal: string) {
    if (accepted) setField(proposal);
  }

  function handleSearch(next: SearchResult) {
    setResult(next);
    setHistory(next.recentSearches);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: "100%" }}>
      <CCheckbox
        checked={accepted}
        onValueChange={(checked) => setAccepted(checked === true)}
      >
        Accept updates (uncheck to demonstrate controlled rejection)
      </CCheckbox>
      <CSearch
        model={model}
        modelField={field}
        fields={fields}
        recentSearches={history}
        editMode="direct"
        searchButton
        buttonText="Search"
        clearable
        aria-label="Controlled field search"
        onModelChange={updateModel}
        onModelFieldChange={updateField}
        onSearch={handleSearch}
      />
      <div>
        <CButton
          variant="text"
          onClick={() => setModel({ name: "External value", tenant: "demo" })}
        >
          Replace model externally
        </CButton>
      </div>
      <div>Accepted model: {JSON.stringify(model)}</div>
      {!accepted && (
        <p role="status">
          The parent is rejecting edits and clears; turn the checkbox back on to resume.
        </p>
      )}
      {result && (
        <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
