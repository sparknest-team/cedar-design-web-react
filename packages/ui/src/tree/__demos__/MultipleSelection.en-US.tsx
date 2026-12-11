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
        multiple
      </CCheckbox>
      <CTypographyText>Current: {selectedValues.join(" , ") || "-"}</CTypographyText>
      <CTree
        aria-label="Multiple-selection tree"
        selectedValues={selectedValues}
        onSelect={(keys) => setSelectedValues(keys)}
        multiple={multiple}
        data={treeData}
      />
    </div>
  );
}
