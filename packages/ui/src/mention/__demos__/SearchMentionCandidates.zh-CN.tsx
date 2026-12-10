import { useState } from "react";

const people = [
  { value: "lin", label: "陈琳" },
  { value: "ada", label: "艾达" },
  { value: "bob", label: "鲍勃" },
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
      <CMention options={people} aria-label="本地候选" placeholder="输入 @lin 或姓名" />
      <CMention
        options={searchPeople}
        minSearchLength={1}
        searchDelay={120}
        aria-label="远程候选"
        placeholder="先输入 @a，再输入 @bob"
        onSearch={(nextQuery) => setQuery(nextQuery)}
      />
      <output aria-live="polite">{query}</output>
    </CSpace>
  );
}
