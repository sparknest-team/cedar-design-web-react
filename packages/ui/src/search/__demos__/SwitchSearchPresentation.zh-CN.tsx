import { useState } from "react";
import type { SearchResult } from "@cedar-design/ui-react/search";

export default function SwitchSearchPresentation() {
  const [clickToEdit, setClickToEdit] = useState(false);
  const [keyword, setKeyword] = useState<string | null>("");
  const [history, setHistory] = useState(["项目 A", "设备 B"]);
  const [lastAction, setLastAction] = useState("尚未搜索");

  function recordSearch(result: SearchResult) {
    setHistory(result.recentSearches);
    setLastAction(result.modelValue ?? "");
  }

  function recordAction(result: SearchResult) {
    setLastAction(result.modelValue ?? "");
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: "100%" }}>
      <CCheckbox
        checked={clickToEdit}
        onValueChange={(checked) => setClickToEdit(checked === true)}
      >
        单击编辑关键词
      </CCheckbox>
      <CSearch
        value={keyword}
        onValueChange={setKeyword}
        editMode={clickToEdit ? "click" : "direct"}
        recentSearches={history}
        label="资源"
        placeholder="输入资源名称"
        clearable
        showAction
        actionText="取消"
        onCancel={() => setLastAction("已取消")}
        onSearch={recordSearch}
      />
      <CSearch
        value={keyword}
        onValueChange={setKeyword}
        searchButton
        buttonProps={{ variant: "outline" }}
        placeholder="自定义按钮插槽"
        aria-label="自定义按钮插槽"
        renderButtonIcon={() => <CIconSearch aria-hidden="true" />}
        renderButtonContent={() => "查找"}
        onSearch={recordAction}
      />
      <div>最近操作：{lastAction}</div>
    </div>
  );
}
