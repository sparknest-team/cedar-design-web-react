import { useState } from "react";

type TagEntry = string | number | { value?: string | number; label?: string };
type TagSelection = TagEntry | TagEntry[] | null;

const titles = new Map([
  ["react.dev", "React"],
  ["github.com", "GitHub"],
]);

async function searchLinks(query: string, { signal }: { signal: AbortSignal }) {
  const address = query.trim();
  let url: URL;
  try {
    url = new URL(address);
  } catch {
    return [];
  }
  const title = titles.get(url.hostname);
  if (!["http:", "https:"].includes(url.protocol) || !title) return [];
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", cancel);
      resolve();
    }, 400);
    function cancel() {
      clearTimeout(timer);
      reject(signal.reason);
    }
    if (signal.aborted) cancel();
    else signal.addEventListener("abort", cancel, { once: true });
  });
  return [{ value: address, label: title }];
}

export default function LinkTitle() {
  const [links, setLinks] = useState<TagSelection>([]);
  const [submitted, setSubmitted] = useState<TagSelection>();
  const [error, setError] = useState(false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(links);
      }}
    >
      <CSpace direction="column" size={12}>
        <p style={{ margin: 0 }}>粘贴或输入 https://react.dev 或 https://github.com，等待标题加载。</p>
        <CInputTag
          editMode="direct"
          value={links}
          onValueChange={setLinks}
          options={searchLinks}
          aria-label="粘贴或输入链接"
          placeholder="粘贴或输入链接"
          minSearchLength={8}
          autoCommitSingle
          uniqueValue
          clearable
          onSearch={() => setError(false)}
          onLoadError={() => setError(true)}
        />
        {error && <p role="alert" style={{ margin: 0 }}>读取链接标题失败。</p>}
        <div>
          <CButton htmlType="submit" disabled={!Array.isArray(links) || !links.length}>
            提交链接
          </CButton>
        </div>
        {submitted !== undefined && <pre role="status" style={{ margin: 0 }}>{JSON.stringify({ links: submitted }, null, 2)}</pre>}
      </CSpace>
    </form>
  );
}
