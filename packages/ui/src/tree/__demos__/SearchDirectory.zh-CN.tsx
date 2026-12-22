import { useState } from "react";

const departments = [
  { code: "team", name: "配送团队", branches: [
    { code: "port", name: "港口站" },
    { code: "hub", name: "中心站" },
  ] },
  { code: "support", name: "客户服务" },
];

export default function SearchDirectory() {
  const [query, setQuery] = useState("");
  return <div style={{ display: "grid", gap: 10 }}>
    <CInput
      aria-label="搜索部门"
      placeholder="搜索部门"
      clearable
      value={query}
      onValueChange={next => setQuery(next ?? "")}
    />
    <CTree aria-label="部门目录" data={departments} searchValue={query}
      fieldNames={{ value: "code", label: "name", children: "branches" }}
      renderExtra={node => <small>{String(node.code)}</small>} />
  </div>;
}
