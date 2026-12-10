import type { TreeNodeData } from "@cedar-design/ui-react/tree";

const treeData: TreeNodeData[] = [
  {
    label: "主干",
    value: "node1",
    children: [{ label: "叶节点", value: "node2" }],
  },
  {
    label: "主干",
    value: "node3",
    children: [
      { label: "叶节点", value: "node4", switcherIcon: () => <CIconDriveFile /> },
      { label: "叶节点", value: "node5", switcherIcon: () => <CIconDriveFile /> },
    ],
  },
];

export default function CustomIcons() {
  return (
    <CTree
      aria-label="定制切换器图标树"
      data={treeData}
      showLine
      renderSwitcherIcon={(node) => (node.children?.length ? <CIconDown /> : <CIconStar />)}
    />
  );
}
