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
      { label: "叶节点", value: "node4", icon: () => <CIconDriveFile /> },
      { label: "叶节点", value: "node5", icon: () => <CIconDriveFile /> },
    ],
  },
];

export default function NodeIcon() {
  return <CTree aria-label="定制节点图标树" data={treeData} renderIcon={() => <CIconStar />} />;
}
