import { useEffect, useRef, useState } from "react";

type TagEntry = string | number | { value?: string | number; label?: string };
type TagSelection = TagEntry | TagEntry[] | null;

const ids = ["alex", "sam"];
const labels = ["Alex Wang", "Sam Lee"];
const directory = new Map(ids.map((id, index) => [id, labels[index]]));

export default function AsyncFallbackRestore() {
  const [members, setMembers] = useState<TagSelection>(ids);
  const [saved, setSaved] = useState<TagSelection>(ids);
  const [names, setNames] = useState<ReadonlyMap<string, string>>(directory);
  const [generation, setGeneration] = useState(0);
  const [read, setRead] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function saveAndReload() {
    const snapshot = Array.isArray(members) ? [...members] : members;
    setSaved(snapshot);
    setMembers(snapshot);
    setGeneration((value) => value + 1);
    setNames(new Map());
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNames(directory), 1500);
  }

  return (
    <CSpace direction="column" size={12}>
      <p>Save and reload. IDs appear until the names arrive, and switching between edit and read preserves the selection.</p>
      <CInputTag
        key={generation}
        editMode="direct"
        aria-label="Team members"
        value={members}
        onValueChange={setMembers}
        readPretty={read}
        fallbackOption={(value) => {
          const label = names.get(String(value));
          return label === undefined ? undefined : { value, label };
        }}
      />
      <CSpace wrap>
        <CButton onClick={saveAndReload}>Save and reload</CButton>
        <CButton variant="outline" onClick={() => setRead((value) => !value)}>
          {read ? "Edit" : "Read"}
        </CButton>
      </CSpace>
      <p role="status">{names.size ? "Names loaded" : "Loading names"}</p>
      <p>
        Saved IDs <code>{JSON.stringify(saved)}</code>
      </p>
    </CSpace>
  );
}
