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
      { label: "Leaf", value: "node4", switcherIcon: () => <CIconDriveFile /> },
      { label: "Leaf", value: "node5", switcherIcon: () => <CIconDriveFile /> },
    ],
  },
];

export default function CustomIcons() {
  return (
    <CTree
      aria-label="Tree with custom switcher icons"
      data={treeData}
      showLine
      renderSwitcherIcon={(node) => (node.children?.length ? <CIconDown /> : <CIconStar />)}
    />
  );
}
