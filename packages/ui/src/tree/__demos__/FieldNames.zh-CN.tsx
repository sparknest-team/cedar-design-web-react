import type { TreeNodeData } from "@cedar-design/ui-react/tree";

const treeData: TreeNodeData[] = [
  {
    label: "主干 0-0",
    value: "0-0",
    items: [
      {
        label: "分支 0-0-2",
        value: "0-0-2",
        selectable: false,
        customIcon: () => <CIconDriveFile />,
        items: [
          {
            label: "叶节点",
            value: "0-0-2-1",
            items: [
              {
                label: "叶节点 0-0-2",
                value: "0-0-2-1-0",
                items: [
                  {
                    label: "叶节点",
                    customIcon: () => <CIconStar />,
                    value: "0-0-2-1-0-0",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    label: "主干 0-1",
    value: "0-1",
    items: [
      {
        label: "分支 0-1-1",
        value: "0-1-1",
        items: [
          {
            label: "叶节点",
            value: "0-1-1-0",
          },
        ],
      },
    ],
  },
];

export default function FieldNames() {
  return (
    <CTree
      aria-label="自定义字段名称树"
      defaultSelectedValues={["0-0-2-1-0-0"]}
      fieldNames={{
        value: "value",
        label: "label",
        children: "items",
        icon: "customIcon",
      }}
      data={treeData}
    />
  );
}
