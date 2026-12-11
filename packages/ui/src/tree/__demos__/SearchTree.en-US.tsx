import { useState } from "react";
import type { TreeNodeData } from "@cedar-design/ui-react/tree";

const nodes: TreeNodeData[] = [
  {
    value: "projects",
    label: "Projects",
    children: [
      { value: "design", label: "Design review" },
      { value: "release", label: "Release plan" },
    ],
  },
  {
    value: "team",
    label: "Team",
    children: [{ value: "support", label: "Customer support" }],
  },
];

export default function SearchTree() {
  const [query, setQuery] = useState("");

  return (
    <CSpace direction="column">
      <CInput
        aria-label="Search nodes"
        value={query}
        onValueChange={(next) => setQuery(next ?? "")}
        placeholder="Search nodes"
        clearable
      />
      <CTree aria-label="Searchable tree" data={nodes} searchValue={query} />
    </CSpace>
  );
}
