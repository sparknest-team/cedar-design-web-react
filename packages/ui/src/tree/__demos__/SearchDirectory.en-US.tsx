import { useState } from "react";

const departments = [
  { code: "team", name: "Delivery team", branches: [
    { code: "port", name: "Port depot" },
    { code: "hub", name: "Central depot" },
  ] },
  { code: "support", name: "Customer support" },
];

export default function SearchDirectory() {
  const [query, setQuery] = useState("");
  return <div style={{ display: "grid", gap: 10 }}>
    <CInput
      aria-label="Search departments"
      placeholder="Search departments"
      clearable
      value={query}
      onValueChange={next => setQuery(next ?? "")}
    />
    <CTree aria-label="Department directory" data={departments} searchValue={query}
      fieldNames={{ value: "code", label: "name", children: "branches" }}
      renderExtra={node => <small>{String(node.code)}</small>} />
  </div>;
}
