import { useState } from "react";
import type { SearchResult } from "@cedar-design/ui-react/search";

export default function TicketSearchButton() {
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
        searchButton
        buttonText="查询"
        placeholder="点击查询按钮提交"
        aria-label="点击查询按钮提交"
        onSearch={handleSearch}
      />
      <p role="status">已提交：{submitted || "尚未搜索"}</p>
    </>
  );
}
