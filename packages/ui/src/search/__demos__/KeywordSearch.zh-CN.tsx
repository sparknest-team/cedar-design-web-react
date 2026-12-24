import { useState } from "react";
import type { SearchResult } from "@cedar-design/ui-react/search";

export default function KeywordSearch() {
  const [keyword, setKeyword] = useState<string | null>("");
  const [submitted, setSubmitted] = useState("");
  function handleSearch(result: SearchResult) {
    setSubmitted(result.modelValue ?? "");
  }
  return (
    <>
      <CSearch
        value={keyword}
        onValueChange={setKeyword}
        placeholder="输入关键词后按 Enter"
        aria-label="输入关键词后按 Enter"
        onSearch={handleSearch}
      />
      <p role="status">已提交：{submitted || "尚未搜索"}</p>
    </>
  );
}
