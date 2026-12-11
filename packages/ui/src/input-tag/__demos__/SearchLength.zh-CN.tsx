import { useState } from "react";

const people = [
  { value: "ada", label: "Ada（小雅）" },
  { value: "adam", label: "Adam（小安）" },
];

async function loadPeople(query: string, { signal }: { signal: AbortSignal }) {
  const keyword = query.toLowerCase();
  const matches = people.filter((person) => person.label.toLowerCase().includes(keyword));
  await new Promise<void>((resolve) => window.setTimeout(resolve, 200));
  signal.throwIfAborted();
  return matches;
}

export default function SearchLength() {
  const [minimum, setMinimum] = useState(4);
  const [searches, setSearches] = useState(0);

  return (
    <CSpace direction="column" size={8}>
      <p style={{ margin: 0 }}>输入 Ada，再点击较短的长度以加载候选，输入框会保持聚焦。</p>
      <div role="group" aria-label="最短搜索长度" style={{ display: "flex", gap: 8 }}>
        {[2, 3, 4].map((length) => (
          <CButton
            key={length}
            size="sm"
            variant={length === minimum ? "tonal" : "text"}
            aria-pressed={length === minimum}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => setMinimum(length)}
          >
            {length}
          </CButton>
        ))}
      </div>
      <CInputTag
        editMode="direct"
        aria-label="成员目录"
        minSearchLength={minimum}
        searchDelay={100}
        options={loadPeople}
        onSearch={() => setSearches((current) => current + 1)}
      />
      <output>搜索事件：{searches}</output>
    </CSpace>
  );
}
