import { useState } from "react";
import type { TreeCheckedStrategy, TreeNodeData, TreeNodeValue } from "@cedar-design/ui-react/tree";

const treeData: TreeNodeData[] = [
  {
    label: "主干 0-0",
    value: "0-0",
    children: [
      { label: "叶节点", value: "0-0-1" },
      {
        label: "分支 0-0-2",
        value: "0-0-2",
        children: [{ label: "叶节点", value: "0-0-2-1" }],
      },
    ],
  },
  {
    label: "主干 0-1",
    value: "0-1",
    children: [
      {
        label: "分支 0-1-1",
        value: "0-1-1",
        children: [
          { label: "叶节点", value: "0-1-1-1" },
          { label: "叶节点", value: "0-1-1-2" },
        ],
      },
      { label: "叶节点", value: "0-1-2" },
    ],
  },
];

const strategyOptions: Array<{ value: TreeCheckedStrategy; label: string }> = [
  { value: "all", label: "显示全部" },
  { value: "parent", label: "仅父节点" },
  { value: "child", label: "仅子节点" },
];

export default function CheckedStrategies() {
  const [checkedStrategy, setTreeCheckedStrategy] = useState<TreeCheckedStrategy>("all");
  const [checkedValues, setCheckedValues] = useState<TreeNodeValue[]>([]);

  return (
    <div style={{ display: "grid", gap: 16, justifyItems: "start" }}>
      <CRadioGroup
        aria-label="回填策略"
        variant="enclosed"
        value={checkedStrategy}
        onValueChange={(next) => {
          if (next === "all" || next === "parent" || next === "child") {
            setTreeCheckedStrategy(next);
            setCheckedValues([]);
          }
        }}
      >
        {strategyOptions.map((item) => (
          <CRadio key={item.value} value={item.value}>
            {item.label}
          </CRadio>
        ))}
      </CRadioGroup>
      <CTypographyText>当前回填：{checkedValues.join(" , ") || "-"}</CTypographyText>
      <CTree
        aria-label="回填策略树"
        checkable
        checkedValues={checkedValues}
        onCheck={(keys) => setCheckedValues(keys)}
        checkedStrategy={checkedStrategy}
        data={treeData}
      />
    </div>
  );
}
