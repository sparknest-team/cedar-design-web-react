import { useState } from "react";
import type { TreeNodeData } from "@cedar-design/ui-react/tree";

interface MilestoneNode extends TreeNodeData {
  priority?: boolean;
  children?: MilestoneNode[];
}

const nodes: MilestoneNode[] = [
  {
    value: "projects",
    label: "Projects",
    children: [
      { value: "design", label: "Design review", priority: true },
      { value: "release", label: "Release plan", priority: false },
    ],
  },
  {
    value: "team",
    label: "Team",
    children: [{ value: "support", label: "Customer support", priority: true }],
  },
];

export default function SearchFilterTree() {
  const [query, setQuery] = useState("");
  const [priorityOnly, setPriorityOnly] = useState(false);

  return (
    <CSpace direction="column">
      <CSpace wrap align="center">
        <CInput
          aria-label="Search nodes"
          value={query}
          onValueChange={(next) => setQuery(next ?? "")}
          placeholder="Search by label"
          clearable
        />
        <CCheckbox
          checked={priorityOnly}
          onValueChange={(next) => setPriorityOnly(Boolean(next))}
        >
          Priority items only
        </CCheckbox>
      </CSpace>
      <CTree
        aria-label="Search and filter tree"
        data={nodes}
        searchValue={query}
        filterTreeNode={
          priorityOnly ? (node) => Boolean((node as MilestoneNode).priority) : undefined
        }
      />
    </CSpace>
  );
}
