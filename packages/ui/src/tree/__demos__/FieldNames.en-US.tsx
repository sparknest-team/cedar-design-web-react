import type { TreeNodeData } from "@cedar-design/ui-react/tree";

const treeData: TreeNodeData[] = [
  {
    label: "Trunk 0-0",
    value: "0-0",
    items: [
      {
        label: "Branch 0-0-2",
        value: "0-0-2",
        selectable: false,
        customIcon: () => <CIconDriveFile />,
        items: [
          {
            label: "Leaf",
            value: "0-0-2-1",
            items: [
              {
                label: "Leaf 0-0-2",
                value: "0-0-2-1-0",
                items: [
                  {
                    label: "Leaf",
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
    label: "Trunk 0-1",
    value: "0-1",
    items: [
      {
        label: "Branch 0-1-1",
        value: "0-1-1",
        items: [
          {
            label: "Leaf",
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
      aria-label="Custom field names tree"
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
