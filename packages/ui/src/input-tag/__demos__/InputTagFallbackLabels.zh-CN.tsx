import { useState } from "react";

type TagEntry = string | number | { value?: string | number; label?: string };
type TagSelection = TagEntry | TagEntry[] | null;

export default function InputTagFallbackLabels() {
  const [urls, setUrls] = useState<TagSelection>(["https://vuejs.org", "https://github.com"]);
  const [titles, setTitles] = useState<Record<string, string>>({});

  function loadTitles() {
    setTitles({
      "https://vuejs.org": "Vue.js",
      "https://github.com": "GitHub",
    });
  }

  return (
    <CSpace direction="column" style={{ width: "100%" }} size={12}>
      <CInputTag
        aria-label="链接反显标题"
        value={urls}
        onValueChange={setUrls}
        fallbackOption={(value) => ({
          value,
          label: titles[String(value)] ?? String(value),
        })}
      />
      <CButton onClick={loadTitles}>模拟获取标题</CButton>
      <pre style={{ margin: 0 }}>{JSON.stringify(urls, null, 2)}</pre>
    </CSpace>
  );
}
