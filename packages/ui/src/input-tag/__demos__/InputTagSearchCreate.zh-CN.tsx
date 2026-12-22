import { useState } from "react";

type TagEntry = string | number | { value?: string | number; label?: string };
type TagSelection = TagEntry | TagEntry[] | null;

const people = [
  { value: "alice", label: "Alice · 设计" },
  { value: "alan", label: "Alan · 产品" },
  { value: "bob", label: "Bob · 开发" },
];

async function searchPeople(query: string, { signal }: { signal: AbortSignal }) {
  await new Promise<void>((resolve, reject) => {
    const cancel = () => {
      clearTimeout(timer);
      reject(new DOMException("Aborted", "AbortError"));
    };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", cancel);
      resolve();
    }, 350);
    if (signal.aborted) cancel();
    else signal.addEventListener("abort", cancel, { once: true });
  });
  return people.filter((person) => person.value.includes(query.toLowerCase()));
}

export default function InputTagSearchCreate() {
  const [tags, setTags] = useState<TagSelection>([]);
  const [singleTag, setSingleTag] = useState<TagSelection>(null);
  const [error, setError] = useState("");

  return (
    <CSpace direction="column" style={{ width: "100%" }} size={12}>
      <p style={{ margin: 0 }}>输入或粘贴至少两个字符，输入 al 选择多个结果中的一项；输入 bob 自动提交唯一结果。</p>
      <CInputTag
        aria-label="搜索账号"
        placeholder="搜索账号"
        value={tags}
        onValueChange={setTags}
        options={searchPeople}
        minSearchLength={2}
        searchDelay={250}
        autoCommitSingle
        uniqueValue
        onSearch={() => setError("")}
        onLoadError={() => setError("搜索失败")}
      />
      {error && <p role="alert" style={{ margin: 0 }}>{error}</p>}
      <p style={{ margin: 0 }}>保存的账号 {JSON.stringify(tags)}</p>
      <p style={{ margin: 0 }}>单值模式：选择新账号替换旧值；无匹配时按回车保存输入。</p>
      <CInputTag
        aria-label="单个账号"
        placeholder="单个账号"
        multiple={false}
        value={singleTag}
        onValueChange={setSingleTag}
        options={searchPeople}
        minSearchLength={2}
        searchDelay={250}
        autoCommitSingle
      />
      <p style={{ margin: 0 }}>单个账号 {JSON.stringify(singleTag)}</p>
    </CSpace>
  );
}
