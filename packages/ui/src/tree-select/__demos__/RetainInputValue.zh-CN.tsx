import { useState } from "react";

const data = [
  { value: "alice", label: "Alice" },
  { value: "alan", label: "Alan" },
  { value: "bob", label: "Bob" },
];

function toStringList(next: unknown): string[] {
  return Array.isArray(next) ? next.map(String) : [];
}

export default function RetainInputValue() {
  const [cleared, setCleared] = useState<string[]>([]);
  const [retained, setRetained] = useState<string[]>([]);
  const [clearQuery, setClearQuery] = useState("");
  const [retainedQuery, setRetainedQuery] = useState("");

  return (
    <CSpace direction="column" size={12}>
      <p style={{ margin: 0 }}>
        输入 Al 后选择 Alice：两个字段都会选中 Alice，区别是是否保留搜索词。
      </p>
      <CTreeSelect
        aria-label="选择后清空搜索词"
        value={cleared}
        onValueChange={(next) => setCleared(toStringList(next))}
        inputValue={clearQuery}
        onInputValueChange={setClearQuery}
        data={data}
        filterable
        multiple
        placeholder="选择后清空搜索词"
      />
      <output>
        已选：{JSON.stringify(cleared)}；搜索词：{JSON.stringify(clearQuery)}
      </output>
      <CTreeSelect
        aria-label="选择后保留搜索词"
        value={retained}
        onValueChange={(next) => setRetained(toStringList(next))}
        inputValue={retainedQuery}
        onInputValueChange={setRetainedQuery}
        data={data}
        filterable
        multiple
        retainInputValue
        placeholder="选择后保留搜索词"
      />
      <output>
        已选：{JSON.stringify(retained)}；搜索词：{JSON.stringify(retainedQuery)}
      </output>
    </CSpace>
  );
}
