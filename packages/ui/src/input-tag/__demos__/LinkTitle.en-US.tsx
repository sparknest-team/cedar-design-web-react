import { useState } from "react";

type TagEntry = string | number | { value?: string | number; label?: string };
type TagSelection = TagEntry | TagEntry[] | null;

const titles: Record<string, string> = {
  "vuejs.org": "Vue.js",
  "github.com": "GitHub",
};

async function searchLinks(query: string, { signal }: { signal: AbortSignal }) {
  const address = query.trim();
  let url: URL;
  try {
    url = new URL(address);
    if (!["http:", "https:"].includes(url.protocol) || !url.hostname.includes(".")) {
      return [];
    }
  } catch {
    return [];
  }
  const title = titles[url.hostname];
  if (!title) return [];
  await new Promise<void>((resolve, reject) => {
    const cancel = () => {
      clearTimeout(timer);
      reject(new DOMException("Aborted", "AbortError"));
    };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", cancel);
      resolve();
    }, 400);
    if (signal.aborted) cancel();
    else signal.addEventListener("abort", cancel, { once: true });
  });
  return [{ value: address, label: title }];
}

export default function LinkTitle() {
  const [links, setLinks] = useState<TagSelection>([]);
  const [submitted, setSubmitted] = useState<TagEntry[] | null>(null);
  const [error, setError] = useState("");
  const hasLinks = Array.isArray(links) && links.length > 0;

  return (
    <CSpace direction="column" style={{ width: "100%" }} size={12}>
      <p style={{ margin: 0 }}>
        Paste or type one of the example URLs to resolve its title.
      </p>
      <CInputTag
        value={links}
        onValueChange={setLinks}
        options={searchLinks}
        minSearchLength={8}
        searchDelay={300}
        autoCommitSingle
        uniqueValue
        placeholder="Paste or type a URL"
        aria-label="Paste or type a URL"
        clearable
        onSearch={() => setError("")}
        onLoadError={() => setError("Could not fetch the title.")}
      />
      {error && (
        <p role="alert" style={{ margin: 0 }}>
          {error}
        </p>
      )}
      <CButton
        disabled={!hasLinks}
        onClick={() => setSubmitted(Array.isArray(links) ? [...links] : [])}
      >
        Submit
      </CButton>
      {submitted !== null && (
        <pre aria-live="polite" style={{ margin: 0 }}>
          {JSON.stringify({ links: submitted }, null, 2)}
        </pre>
      )}
    </CSpace>
  );
}
