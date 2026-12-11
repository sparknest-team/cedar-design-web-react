import { useState } from "react";
import type { TreeNodeData, TreeNodeValue } from "@cedar-design/ui-react/tree";

const treeData: TreeNodeData[] = [
  {
    label: "主干 0-0",
    value: "0-0",
    children: [
      { label: "叶节点", value: "0-0-1" },
      {
        label: "分支 0-0-2",
        value: "0-0-2",
        disabled: true,
        children: [
          { label: "叶节点", value: "0-0-2-1" },
          { label: "叶节点", value: "0-0-2-2", disableCheckbox: true },
        ],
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
        取消父子节点关联 (checkStrictly)
      </CCheckbox>
      <CTree
        aria-label="带复选框的树"
        checkable
        checkedValues={checkedValues}
        onCheck={(keys) => setCheckedValues(keys)}
        checkStrictly={checkStrictly}
        data={treeData}
      />
    </div>
  );
}
