import { useState } from "react";

type TagEntry = string | number | { value?: string | number; label?: string };
type TagSelection = TagEntry | TagEntry[] | null;

const people = [{ value: "ada", label: "Ada Lovelace" }];

async function loadPeople(query: string, { signal }: { signal: AbortSignal }) {
  signal.throwIfAborted();
  const keyword = query.toLowerCase();
  if (keyword === "offline") {
    throw new Error("The member directory is unavailable. Try a different search.");
  }
  return people.filter((person) => person.label.toLowerCase().includes(keyword));
}

export default function SearchRecovery() {
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<TagSelection>([]);
  return (
    <CSpace direction="column" size={8}>
      <p style={{ margin: 0 }}>Type offline to see the error, then type Ada and select the returned member.</p>
      <CInputTag
        editMode="direct"
        aria-label="Member search"
        options={loadPeople}
        searchDelay={150}
        value={selected}
        onValueChange={setSelected}
        onSearch={() => setError("")}
        onLoadError={(reason) => setError(reason instanceof Error ? reason.message : String(reason))}
      />
      {error && <p role="alert" style={{ margin: 0 }}>{error}</p>}
      <output>{Array.isArray(selected) ? selected.join(", ") : String(selected ?? "")}</output>
    </CSpace>
  );
}
