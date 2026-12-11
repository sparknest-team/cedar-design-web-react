import { useState } from "react";
import type { TreeNodeData, TreeNodeValue } from "@cedar-design/ui-react/tree";

const treeData: TreeNodeData[] = [
  {
    label: "Trunk 0-0",
    value: "0-0",
    children: [
      { label: "Leaf", value: "0-0-1" },
      {
        label: "Branch 0-0-2",
        value: "0-0-2",
        disabled: true,
        children: [
          { label: "Leaf", value: "0-0-2-1" },
          { label: "Leaf", value: "0-0-2-2", disableCheckbox: true },
        ],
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

export default function CheckableTree() {
  const [checkStrictly, setCheckStrictly] = useState(false);
  const [checkedValues, setCheckedValues] = useState<TreeNodeValue[]>([]);

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <CCheckbox
        checked={checkStrictly}
        onValueChange={(next) => {
          setCheckStrictly(Boolean(next));
          setCheckedValues([]);
        }}
      >
        checkStrictly
      </CCheckbox>
      <CTree
        aria-label="Checkable tree"
        checkable
        checkedValues={checkedValues}
        onCheck={(keys) => setCheckedValues(keys)}
        checkStrictly={checkStrictly}
        data={treeData}
      />
    </div>
  );
}
