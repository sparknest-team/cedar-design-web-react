import type { TreeNodeData } from "@cedar-design/ui-react/tree";

const treeData: TreeNodeData[] = [
  {
    label: "Trunk",
    value: "node1",
    children: [{ label: "Leaf", value: "node2" }],
  },
  {
    label: "Trunk",
    value: "node3",
    children: [
      { label: "Leaf", value: "node4", icon: () => <CIconDriveFile /> },
      { label: "Leaf", value: "node5", icon: () => <CIconDriveFile /> },
    ],
  },
];

export default function NodeIcon() {
  return <CTree aria-label="Tree with custom node icons" data={treeData} renderIcon={() => <CIconStar />} />;
}
