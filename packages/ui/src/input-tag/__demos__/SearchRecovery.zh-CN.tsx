import { useState } from "react";

type TagEntry = string | number | { value?: string | number; label?: string };
type TagSelection = TagEntry | TagEntry[] | null;

const people = [{ value: "ada", label: "Ada（小雅）" }];

async function loadPeople(query: string, { signal }: { signal: AbortSignal }) {
  signal.throwIfAborted();
  const keyword = query.toLowerCase();
  if (keyword === "offline") {
    throw new Error("暂时无法连接成员目录，请换个关键词继续搜索。");
  }
  return people.filter((person) => person.label.toLowerCase().includes(keyword));
}

export default function SearchRecovery() {
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<TagSelection>([]);
  return (
    <CSpace direction="column" size={8}>
      <p style={{ margin: 0 }}>输入 offline 查看加载失败提示，再输入 Ada 并选择返回的成员。</p>
      <CInputTag
        editMode="direct"
        aria-label="成员搜索"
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
