import { useState } from "react";
import type { TreeNodeData } from "@cedar-design/ui-react/tree";

const nodes: TreeNodeData[] = [
  {
    value: "projects",
    label: "项目",
    children: [
      { value: "design", label: "设计评审" },
      { value: "release", label: "发布计划" },
    ],
  },
  {
    value: "team",
    label: "团队",
    children: [{ value: "support", label: "客户支持" }],
  },
];

export default function SearchTree() {
  const [query, setQuery] = useState("");

  return (
    <CSpace direction="column">
      <CInput
        aria-label="搜索节点"
        value={query}
        onValueChange={(next) => setQuery(next ?? "")}
        placeholder="搜索节点"
        clearable
      />
      <CTree aria-label="搜索树" data={nodes} searchValue={query} />
    </CSpace>
  );
}
