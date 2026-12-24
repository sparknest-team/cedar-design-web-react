import { useState } from "react";
import type { SearchField, SearchResult } from "@cedar-design/ui-react/search";

const inputStyle = { width: "420px", maxWidth: "100%" };
const fields: SearchField[] = [
  {
    value: "id",
    label: "Device ID",
    placeholder: "Enter device ID",
  },
  {
    value: "name",
    label: "Device name",
    placeholder: "Enter device name",
  },
  {
    value: "desc",
    label: "Device description",
    placeholder: "Enter device description",
  },
];

export default function TicketSearchFields() {
  const [keyword, setKeyword] = useState<string | null>("");
  const [modelField, setModelField] = useState("name");
  const [model, setModel] = useState<Record<string, unknown>>({});
  const [recentSearches, setRecentSearches] = useState<string[]>([
    "Device A",
    "Device B",
    "Device C",
  ]);
  const [latestChange, setLatestChange] = useState("");
  const [latestResult, setLatestResult] = useState<SearchResult>();

  function handleSearch(data: SearchResult) {
    setRecentSearches(data.recentSearches);
    setLatestResult(data);
  }

  function resetModel() {
    setModel({});
    setKeyword("");
  }

  return (
    <CSpace direction="column">
      <CSearch
        value={keyword}
        onValueChange={setKeyword}
        modelField={modelField}
        onModelFieldChange={setModelField}
        model={model}
        onModelChange={setModel}
        style={inputStyle}
        fields={fields}
        recentSearches={recentSearches}
        selectStyle={{ minWidth: "140px" }}
        defaultField="name"
        placeholder="Enter search text"
        aria-label="Device search"
        searchButton
        onChange={(value) => setLatestChange(value ?? "")}
        onSearch={handleSearch}
      />
      <div>
        <CButton onClick={resetModel}>Reset Model</CButton>
      </div>
      <div>Last submission: {latestChange || "-"}</div>
      {latestResult && <pre>{JSON.stringify(latestResult, null, 2)}</pre>}
    </CSpace>
  );
}
