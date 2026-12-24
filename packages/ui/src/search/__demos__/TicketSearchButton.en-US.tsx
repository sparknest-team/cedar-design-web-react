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
        buttonText="Search"
        placeholder="Click Search to submit"
        aria-label="Click Search to submit"
        onSearch={handleSearch}
      />
      <p role="status">Submitted: {submitted || "No search yet"}</p>
    </>
  );
}
