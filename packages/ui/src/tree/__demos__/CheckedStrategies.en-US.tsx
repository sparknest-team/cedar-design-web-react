import { useState } from "react";
import type { TreeCheckedStrategy, TreeNodeData, TreeNodeValue } from "@cedar-design/ui-react/tree";

const treeData: TreeNodeData[] = [
  {
    label: "Trunk 0-0",
    value: "0-0",
    children: [
      { label: "Leaf", value: "0-0-1" },
      {
        label: "Branch 0-0-2",
        value: "0-0-2",
        children: [{ label: "Leaf", value: "0-0-2-1" }],
      },
    ],
  },
  {
    label: "Trunk 0-1",
    value: "0-1",
    children: [
      {
        label: "Branch 0-1-1",
        value: "0-1-1",
        children: [
          { label: "Leaf", value: "0-1-1-1" },
          { label: "Leaf", value: "0-1-1-2" },
        ],
      },
      { label: "Leaf", value: "0-1-2" },
    ],
  },
];

const strategyOptions: Array<{ value: TreeCheckedStrategy; label: string }> = [
  { value: "all", label: "show all" },
  { value: "parent", label: "show parent" },
  { value: "child", label: "show child" },
];

export default function CheckedStrategies() {
  const [checkedStrategy, setTreeCheckedStrategy] = useState<TreeCheckedStrategy>("all");
  const [checkedValues, setCheckedValues] = useState<TreeNodeValue[]>([]);

  return (
    <div style={{ display: "grid", gap: 16, justifyItems: "start" }}>
      <CRadioGroup
        aria-label="Checked strategy"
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
      <CTypographyText>Current: {checkedValues.join(" , ") || "-"}</CTypographyText>
      <CTree
        aria-label="Checked strategy tree"
        checkable
        checkedValues={checkedValues}
        onCheck={(keys) => setCheckedValues(keys)}
        checkedStrategy={checkedStrategy}
        data={treeData}
      />
    </div>
  );
}
