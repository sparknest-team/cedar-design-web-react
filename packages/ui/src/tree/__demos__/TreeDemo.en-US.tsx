import type { TreeNodeData } from "@cedar-design/ui-react/tree";

const treeData: TreeNodeData[] = [
  {
    label: "Trunk 0-0",
    value: "0-0",
    children: [
      {
        label: "Branch 0-0-0",
        value: "0-0-0",
        disabled: true,
        children: [
          { label: "Leaf", value: "0-0-0-0" },
          { label: "Leaf", value: "0-0-0-1" },
        ],
      },
      {
        label: "Branch 0-0-1",
        value: "0-0-1",
        children: [{ label: "Leaf", value: "0-0-1-0" }],
      },
    ],
  },
];

export default function TreeDemo() {
  return (
    <CTree
      aria-label="Basic tree"
      data={treeData}
      defaultExpandedValues={["0-0-0"]}
      defaultSelectedValues={["0-0-0", "0-0-1"]}
    />
  );
}
