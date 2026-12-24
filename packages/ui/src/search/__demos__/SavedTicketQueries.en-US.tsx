import { useState } from "react";
import type { SearchResult } from "@cedar-design/ui-react/search";

const inputStyle = { width: "360px", maxWidth: "100%" };
const storageKey = "__cedar_search_history__";

function loadRecentSearches(): string[] {
  try {
    if (typeof localStorage === "undefined") return [];
    const parsed: unknown = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(parsed) && parsed.every((item) => typeof item === "string")
      ? parsed
      : [];
  } catch {
    return [];
  }
}

export default function SavedTicketQueries() {
  const [keyword, setKeyword] = useState<string | null>("");
  const [recentSearches, setRecentSearches] = useState<string[]>(loadRecentSearches);

  function saveRecentSearches(list: string[]) {
    setRecentSearches(list);
    try {
      localStorage.setItem(storageKey, JSON.stringify(list));
    } catch {
      // Keep the updated list in memory.
    }
  }

  function handleSearch(data: SearchResult) {
    saveRecentSearches(data.recentSearches);
  }

  return (
    <CSpace direction="column">
      <CSearch
        value={keyword}
        onValueChange={setKeyword}
        style={inputStyle}
        placeholder="Save search history in localStorage"
        aria-label="Save search history in localStorage"
        recentSearches={recentSearches}
        onSearch={handleSearch}
      />
      <div>
        <CButton onClick={() => saveRecentSearches([])}>Clear History</CButton>
      </div>
    </CSpace>
  );
}
