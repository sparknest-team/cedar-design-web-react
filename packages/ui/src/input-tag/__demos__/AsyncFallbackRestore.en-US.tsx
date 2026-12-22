import { useEffect, useRef, useState } from "react";

type TagEntry = string | number | { value?: string | number; label?: string };
type TagSelection = TagEntry | TagEntry[] | null;

const ids = ["shuai.meng", "xiaoming", "lisi"];
const directory = new Map<string, string>([
  ["shuai.meng", "Shuai Meng"],
  ["xiaoming", "Alex"],
  ["lisi", "Sam Lee"],
]);

export default function AsyncFallbackRestore() {
  const [values, setValues] = useState<TagSelection>(ids);
  const [saved, setSaved] = useState<TagSelection>(ids);
  const [names, setNames] = useState<ReadonlyMap<string, string>>(directory);
  const [generation, setGeneration] = useState(0);
  const [readPretty, setReadPretty] = useState(false);
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function saveAndReload() {
    const snapshot = Array.isArray(values) ? [...values] : values;
    setSaved(snapshot);
    setValues(snapshot);
    setNames(new Map());
    setGeneration((current) => current + 1);
    setLoading(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setNames(directory);
      setLoading(false);
    }, 1500);
  }

  return (
    <CSpace direction="column" style={{ width: "100%" }} size={12}>
      <p style={{ margin: 0 }}>Save and reload to resolve names asynchronously.</p>
      <CInputTag
        key={generation}
        editMode="direct"
        aria-label="Team members"
        value={values}
        onValueChange={setValues}
        readPretty={readPretty}
        fallbackOption={(value) => {
          const label = names.get(String(value));
          return label === undefined ? undefined : { value, label };
        }}
      />
      <CSpace wrap>
        <CButton onClick={saveAndReload}>Save and reload</CButton>
        <CButton onClick={() => setReadPretty((current) => !current)}>
          {readPretty ? "Edit" : "Read"}
        </CButton>
      </CSpace>
      <div role="status">{loading ? "Loading names…" : "Names loaded"}</div>
      <div>
        Saved values: <code>{JSON.stringify(saved)}</code>
      </div>
    </CSpace>
  );
}
