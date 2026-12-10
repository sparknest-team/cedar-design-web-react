import { useState } from "react";

const people = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

function searchPeople(query: string, { signal }: { signal: AbortSignal }) {
  signal.throwIfAborted();
  return new Promise<typeof people>((resolve, reject) => {
    const queryText = query.toLowerCase();
    const timer = window.setTimeout(() => {
      signal.removeEventListener("abort", abort);
      resolve(people.filter((person) => person.value.includes(queryText) || person.label.toLowerCase().includes(queryText)));
    }, queryText === "a" ? 650 : 230);
    function abort() {
      window.clearTimeout(timer);
      reject(signal.reason);
    }
    signal.addEventListener("abort", abort, { once: true });
  });
}

export default function SearchMentionCandidates() {
  const [query, setQuery] = useState("");
  return (
    <CSpace direction="column" size={8}>
      <CMention options={people} aria-label="Local candidates" placeholder="Type @lin or a name" />
      <CMention
        options={searchPeople}
        minSearchLength={1}
        searchDelay={120}
        aria-label="Remote candidates"
        placeholder="Type @a, then @bob"
        onSearch={(nextQuery) => setQuery(nextQuery)}
      />
      <output aria-live="polite">{query}</output>
    </CSpace>
  );
}
