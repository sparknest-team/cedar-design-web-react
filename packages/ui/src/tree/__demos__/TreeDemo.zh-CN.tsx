import type { TreeNodeData } from "@cedar-design/ui-react/tree";

const treeData: TreeNodeData[] = [
  {
    label: "主干 0-0",
    value: "0-0",
    children: [
      {
        label: "分支 0-0-0",
        value: "0-0-0",
        disabled: true,
        children: [
          { label: "叶节点", value: "0-0-0-0" },
          { label: "叶节点", value: "0-0-0-1" },
        ],
      },
      {
        label: "分支 0-0-1",
        value: "0-0-1",
        children: [{ label: "叶节点", value: "0-0-1-0" }],
      },
    ],
  },
];

export default function TreeDemo() {
  return (
    <CTree
      aria-label="基础树结构"
      data={treeData}
      defaultExpandedValues={["0-0-0"]}
      defaultSelectedValues={["0-0-0", "0-0-1"]}
    />
  );
}
