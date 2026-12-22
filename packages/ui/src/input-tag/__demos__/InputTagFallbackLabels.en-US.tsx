import { useState } from "react";

type TagEntry = string | number | { value?: string | number; label?: string };
type TagSelection = TagEntry | TagEntry[] | null;

export default function InputTagFallbackLabels() {
  const [urls, setUrls] = useState<TagSelection>(["https://react.dev", "https://github.com"]);
  const [titles, setTitles] = useState<Record<string, string>>({});

  function loadTitles() {
    setTitles({
      "https://react.dev": "React",
      "https://github.com": "GitHub",
    });
  }

  return (
    <CSpace direction="column" style={{ width: "100%" }} size={12}>
      <CInputTag
        aria-label="URLs with fallback titles"
        value={urls}
        onValueChange={setUrls}
        fallbackOption={(value) => ({
          value,
          label: titles[String(value)] ?? String(value),
        })}
      />
      <div>
        <CButton onClick={loadTitles}>Load mock titles</CButton>
      </div>
      <pre style={{ margin: 0 }}>{JSON.stringify(urls, null, 2)}</pre>
    </CSpace>
  );
}
