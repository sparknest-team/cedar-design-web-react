import { useState } from "react";

const data = [
  { value: "alice", label: "Alice" },
  { value: "alan", label: "Alan" },
  { value: "bob", label: "Bob" },
];

function toStringList(next: unknown): string[] {
  return Array.isArray(next) ? next.map(String) : [];
}

export default function RetainInputValue() {
  const [cleared, setCleared] = useState<string[]>([]);
  const [retained, setRetained] = useState<string[]>([]);
  const [clearQuery, setClearQuery] = useState("");
  const [retainedQuery, setRetainedQuery] = useState("");

  return (
    <CSpace direction="column" size={12}>
      <p style={{ margin: 0 }}>
        Type Al and select Alice. Both fields select Alice; only the remaining query text differs.
      </p>
      <CTreeSelect
        aria-label="Clear query after selecting"
        value={cleared}
        onValueChange={(next) => setCleared(toStringList(next))}
        inputValue={clearQuery}
        onInputValueChange={setClearQuery}
        data={data}
        filterable
        multiple
        placeholder="Clear query after selecting"
      />
      <output>
        Selected: {JSON.stringify(cleared)}; query: {JSON.stringify(clearQuery)}
      </output>
      <CTreeSelect
        aria-label="Keep query after selecting"
        value={retained}
        onValueChange={(next) => setRetained(toStringList(next))}
        inputValue={retainedQuery}
        onInputValueChange={setRetainedQuery}
        data={data}
        filterable
        multiple
        retainInputValue
        placeholder="Keep query after selecting"
      />
      <output>
        Selected: {JSON.stringify(retained)}; query: {JSON.stringify(retainedQuery)}
      </output>
    </CSpace>
  );
}
