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
        placeholder="Enter keywords and press Enter"
        aria-label="Enter keywords and press Enter"
        onSearch={handleSearch}
      />
      <p role="status">Submitted: {submitted || "No search yet"}</p>
    </>
  );
}
