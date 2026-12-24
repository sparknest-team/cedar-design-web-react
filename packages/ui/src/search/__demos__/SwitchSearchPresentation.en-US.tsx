import { useState } from "react";
import type { SearchResult } from "@cedar-design/ui-react/search";

export default function SwitchSearchPresentation() {
  const [clickToEdit, setClickToEdit] = useState(false);
  const [keyword, setKeyword] = useState<string | null>("");
  const [history, setHistory] = useState(["Project A", "Device B"]);
  const [lastAction, setLastAction] = useState("No search yet");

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
        Click to edit the keyword
      </CCheckbox>
      <CSearch
        value={keyword}
        onValueChange={setKeyword}
        editMode={clickToEdit ? "click" : "direct"}
        recentSearches={history}
        label="Resource"
        placeholder="Enter resource name"
        clearable
        showAction
        actionText="Cancel"
        onCancel={() => setLastAction("Cancelled")}
        onSearch={recordSearch}
      />
      <CSearch
        value={keyword}
        onValueChange={setKeyword}
        searchButton
        buttonProps={{ variant: "outline" }}
        placeholder="Custom button slots"
        aria-label="Custom button slots"
        renderButtonIcon={() => <CIconSearch aria-hidden="true" />}
        renderButtonContent={() => "Find"}
        onSearch={recordAction}
      />
      <div>Last action: {lastAction}</div>
    </div>
  );
}
