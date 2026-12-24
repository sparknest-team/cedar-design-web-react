import { useState } from "react";
import type { TreeNodeData } from "@cedar-design/ui-react/tree";

const nodes: TreeNodeData[] = [
  {
    value: "projects",
    label: "项目",
    children: [
      { value: "design", label: "设计评审" },
      { value: "release", label: "发布计划" },
      { value: "archive", label: "历史归档", disabled: true },
    ],
  },
  {
    value: "team",
    label: "团队",
    children: [
      { value: "support", label: "客户支持" },
      { value: "legacy", label: "旧版值班表", disabled: true },
    ],
  },
];

export default function SearchFilter() {
  const [query, setQuery] = useState("");
  const [enabledOnly, setEnabledOnly] = useState(false);

  return (
    <CSpace direction="column">
      <CInput
        aria-label="按名称搜索节点"
        value={query}
        onValueChange={(next) => setQuery(next ?? "")}
        placeholder="搜索节点"
        clearable
      />
      <CCheckbox
        checked={enabledOnly}
        onValueChange={(next) => setEnabledOnly(Boolean(next))}
      >
        仅显示未禁用节点 (filterTreeNode)
      </CCheckbox>
      <CTree
        aria-label="搜索与筛选树"
        data={nodes}
        searchValue={query}
        filterTreeNode={enabledOnly ? (node) => !node.disabled : undefined}
      />
    </CSpace>
  );
}
