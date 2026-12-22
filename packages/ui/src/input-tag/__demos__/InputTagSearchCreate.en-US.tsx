import { useState } from "react";

type TagEntry = string | number | { value?: string | number; label?: string };
type TagSelection = TagEntry | TagEntry[] | null;

const people = [
  { value: "alice", label: "Alice · Design" },
  { value: "alan", label: "Alan · Product" },
  { value: "bob", label: "Bob · Development" },
];

async function searchPeople(query: string, { signal }: { signal: AbortSignal }) {
  await new Promise<void>((resolve, reject) => {
    const cancel = () => {
      clearTimeout(timer);
      reject(new DOMException("Aborted", "AbortError"));
    };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", cancel);
      resolve();
    }, 350);
    if (signal.aborted) cancel();
    else signal.addEventListener("abort", cancel, { once: true });
  });
  return people.filter((person) => person.value.includes(query.toLowerCase()));
}

export default function InputTagSearchCreate() {
  const [tags, setTags] = useState<TagSelection>([]);
  const [singleTag, setSingleTag] = useState<TagSelection>(null);
  const [error, setError] = useState("");

  return (
    <CSpace direction="column" style={{ width: "100%" }} size={12}>
      <p style={{ margin: 0 }}>Type or paste at least two characters. Choose an “al” result, or type “bob” to commit the only result.</p>
      <CInputTag
        aria-label="Search accounts"
        placeholder="Search accounts"
        value={tags}
        onValueChange={setTags}
        options={searchPeople}
        minSearchLength={2}
        searchDelay={250}
        autoCommitSingle
        uniqueValue
        onSearch={() => setError("")}
        onLoadError={() => setError("Search failed")}
      />
      {error && <p role="alert" style={{ margin: 0 }}>{error}</p>}
      <p style={{ margin: 0 }}>Saved IDs: {JSON.stringify(tags)}</p>
      <p style={{ margin: 0 }}>Selecting an account replaces the previous value. Press Enter to save an unmatched entry.</p>
      <CInputTag
        aria-label="Single account"
        placeholder="Single account"
        multiple={false}
        value={singleTag}
        onValueChange={setSingleTag}
        options={searchPeople}
        minSearchLength={2}
        searchDelay={250}
        autoCommitSingle
      />
      <p style={{ margin: 0 }}>Single ID: {JSON.stringify(singleTag)}</p>
    </CSpace>
  );
}
