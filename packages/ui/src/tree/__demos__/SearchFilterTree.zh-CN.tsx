import { useState } from "react";
import type { TreeNodeData } from "@cedar-design/ui-react/tree";

interface MilestoneNode extends TreeNodeData {
  priority?: boolean;
  children?: MilestoneNode[];
}

const nodes: MilestoneNode[] = [
  {
    value: "projects",
    label: "项目",
    children: [
      { value: "design", label: "设计评审", priority: true },
      { value: "release", label: "发布计划", priority: false },
    ],
  },
  {
    value: "team",
    label: "团队",
    children: [{ value: "support", label: "客户支持", priority: true }],
  },
];

export default function SearchFilterTree() {
  const [query, setQuery] = useState("");
  const [priorityOnly, setPriorityOnly] = useState(false);

  return (
    <CSpace direction="column">
      <CSpace wrap align="center">
        <CInput
          aria-label="搜索节点"
          value={query}
          onValueChange={(next) => setQuery(next ?? "")}
          placeholder="输入关键字搜索"
          clearable
        />
        <CCheckbox
          checked={priorityOnly}
          onValueChange={(next) => setPriorityOnly(Boolean(next))}
        >
          仅看重点节点
        </CCheckbox>
      </CSpace>
      <CTree
        aria-label="搜索与筛选树"
        data={nodes}
        searchValue={query}
        filterTreeNode={
          priorityOnly ? (node) => Boolean((node as MilestoneNode).priority) : undefined
        }
      />
    </CSpace>
  );
}
