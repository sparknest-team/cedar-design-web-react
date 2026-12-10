import { useEffect, useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const historyKey = "cedar-react-ticket-history-en-US";
const initialHistory = ["Login failed", "Password reset"];

export default function SavedTicketQueries() {
  const [submitted, setSubmitted] = useState("");
  const [history, updateHistory] = useState(initialHistory);
  useEffect(() => {
    let mounted = true;
    queueMicrotask(() => {
      if (!mounted) return;
      try {
        const saved = window.localStorage.getItem(historyKey);
        if (!saved) return;
        const entries: unknown = JSON.parse(saved);
        if (Array.isArray(entries) && entries.every(entry => typeof entry === "string")) {
          updateHistory(entries);
        }
      } catch {
        // The example can keep its history in memory if storage is unavailable.
      }
    });
    return () => { mounted = false; };
  }, []);
  function setHistory(words: string[]) {
    updateHistory(words);
    try {
      window.localStorage.setItem(historyKey, JSON.stringify(words));
    } catch {
      // The in-memory history remains available.
    }
  }
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div>
        <CSearch label="Search tickets" recentSearches={history} maxSearchHistoryCount={3}
          clearable searchButton buttonText="Find" onSearch={result => {
            setHistory(result.recentSearches);
            setSubmitted(result.modelValue ?? "");
          }} />
        <output aria-live="polite">{submitted || "—"}</output>
      </div>
    </CConfigProvider>
  );
}
