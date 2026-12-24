import { useState } from "react";
import type { SearchResult } from "@cedar-design/ui-react/search";

const fields = [
  { value: "name", label: "设备名称", placeholder: "输入名称" },
  { value: "id", label: "设备 ID", placeholder: "输入 ID" },
];

export default function ControlledSearchCriteria() {
  const [field, setField] = useState("name");
  const [model, setModel] = useState<Record<string, unknown>>({
    name: "设备 A",
    tenant: "demo",
  });
  const [accepted, setAccepted] = useState(true);
  const [history, setHistory] = useState(["设备 A", "42"]);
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
        接受输入与清空（关闭后父级拒绝更新）
      </CCheckbox>
      <CSearch
        model={model}
        modelField={field}
        fields={fields}
        recentSearches={history}
        editMode="direct"
        searchButton
        buttonText="搜索"
        clearable
        aria-label="受控字段搜索"
        onModelChange={updateModel}
        onModelFieldChange={updateField}
        onSearch={handleSearch}
      />
      <div>
        <CButton
          variant="text"
          onClick={() => setModel({ name: "外部替换", tenant: "demo" })}
        >
          外部替换模型
        </CButton>
      </div>
      <div>已接受模型：{JSON.stringify(model)}</div>
      {!accepted && (
        <p role="status">父级正在拒绝输入和清空；打开上方开关后恢复。</p>
      )}
      {result && (
        <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
