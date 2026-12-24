import { useState } from "react";
import type { TreeNodeData } from "@cedar-design/ui-react/tree";

const nodes: TreeNodeData[] = [
  {
    value: "projects",
    label: "Projects",
    children: [
      { value: "design", label: "Design review" },
      { value: "release", label: "Release plan" },
      { value: "archive", label: "Archived roadmap", disabled: true },
    ],
  },
  {
    value: "team",
    label: "Team",
    children: [
      { value: "support", label: "Customer support" },
      { value: "legacy", label: "Legacy rotation", disabled: true },
    ],
  },
];

export default function SearchFilter() {
  const [query, setQuery] = useState("");
  const [enabledOnly, setEnabledOnly] = useState(false);

  return (
    <CSpace direction="column">
      <CInput
        aria-label="Search nodes by label"
        value={query}
        onValueChange={(next) => setQuery(next ?? "")}
        placeholder="Search nodes"
        clearable
      />
      <CCheckbox
        checked={enabledOnly}
        onValueChange={(next) => setEnabledOnly(Boolean(next))}
      >
        Show enabled nodes only (filterTreeNode)
      </CCheckbox>
      <CTree
        aria-label="Search and filter tree"
        data={nodes}
        searchValue={query}
        filterTreeNode={enabledOnly ? (node) => !node.disabled : undefined}
      />
    </CSpace>
  );
}
