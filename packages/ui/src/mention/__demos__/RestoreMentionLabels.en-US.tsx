import { useEffect, useRef, useState } from "react";

const resolvedNames: Record<string, string> = {
  "shuai.meng": "Shuai Meng",
  xiaoming: "Alex",
  lisi: "Sam Lee",
};

export default function RestoreMentionLabels() {
  const [content, setContent] = useState<string | null>(
    "Contact @[shuai.meng], @[xiaoming], @[lisi]",
  );
  const [saved, setSaved] = useState<string | null>(content);
  const [names, setNames] = useState<Record<string, string>>(resolvedNames);
  const [generation, setGeneration] = useState(0);
  const [readPretty, setReadPretty] = useState(false);
  const [loading, setLoading] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const fallbackOption = (value: string | number | boolean) => {
    const label = names[String(value)];
    return label === undefined ? undefined : { label };
  };

  function saveAndReload() {
    const nextSaved = content;
    setSaved(nextSaved);
    if (timerRef.current) clearTimeout(timerRef.current);
    setNames({});
    setContent(nextSaved);
    setGeneration((prev) => prev + 1);
    setLoading(true);
    timerRef.current = setTimeout(() => {
      setNames(resolvedNames);
      setLoading(false);
    }, 1500);
  }

  return (
    <CSpace direction="column" style={{ width: "100%" }} size={12}>
      <p>Save and reload to resolve names asynchronously.</p>
      <CMention
        key={generation}
        value={content}
        onValueChange={setContent}
        atomic
        type="textarea"
        options={[]}
        fallbackOption={fallbackOption}
        readPretty={readPretty}
        aria-label="Reinitialized mentions"
      />
      <CSpace wrap>
        <CButton onClick={saveAndReload}>Save and reload</CButton>
        <CButton onClick={() => setReadPretty((prev) => !prev)}>
          {readPretty ? "Edit" : "Read"}
        </CButton>
      </CSpace>
      <div role="status">{loading ? "Loading names…" : "Names loaded"}</div>
      <div>
        Saved value: <code data-saved-value>{saved}</code>
      </div>
    </CSpace>
  );
}
