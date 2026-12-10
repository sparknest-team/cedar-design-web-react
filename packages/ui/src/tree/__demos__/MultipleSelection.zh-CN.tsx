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

export default function MultipleSelection() {
  const [multiple, setMultiple] = useState(true);
  const [selectedValues, setSelectedValues] = useState<TreeNodeValue[]>([]);

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <CCheckbox
        checked={multiple}
        onValueChange={(next) => {
          setMultiple(Boolean(next));
          setSelectedValues([]);
        }}
      >
        启用多选 (multiple)
      </CCheckbox>
      <CTypographyText>当前选中：{selectedValues.join(" , ") || "-"}</CTypographyText>
      <CTree
        aria-label="多选树"
        selectedValues={selectedValues}
        onSelect={(keys) => setSelectedValues(keys)}
        multiple={multiple}
        data={treeData}
      />
    </div>
  );
}
