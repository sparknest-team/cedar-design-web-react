import { useState } from "react";
import type { SearchField, SearchResult } from "@cedar-design/ui-react/search";

const inputStyle = { width: "420px", maxWidth: "100%" };
const fields: SearchField[] = [
  {
    value: "id",
    label: "设备 ID",
    placeholder: "请输入设备 ID",
  },
  {
    value: "name",
    label: "设备名称",
    placeholder: "请输入设备名称",
  },
  {
    value: "desc",
    label: "设备描述",
    placeholder: "请输入设备描述",
  },
];

export default function TicketSearchFields() {
  const [keyword, setKeyword] = useState<string | null>("");
  const [modelField, setModelField] = useState("name");
  const [model, setModel] = useState<Record<string, unknown>>({});
  const [recentSearches, setRecentSearches] = useState<string[]>([
    "设备 A",
    "设备 B",
    "设备 C",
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
        placeholder="请输入搜索内容"
        aria-label="设备搜索"
        searchButton
        onChange={(value) => setLatestChange(value ?? "")}
        onSearch={handleSearch}
      />
      <div>
        <CButton onClick={resetModel}>重置模型</CButton>
      </div>
      <div>最近提交：{latestChange || "-"}</div>
      {latestResult && <pre>{JSON.stringify(latestResult, null, 2)}</pre>}
    </CSpace>
  );
}
