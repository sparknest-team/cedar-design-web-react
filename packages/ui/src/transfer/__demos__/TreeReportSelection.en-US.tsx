import type { TransferItem } from "@cedar-design/ui-react/transfer";
import type { TreeNodeData } from "@cedar-design/ui-react/tree";

interface BranchNode {
  label: string;
  value: string;
  children?: BranchNode[];
}

const treeData: BranchNode[] = [
  {
    label: "Trunk 0-0",
    value: "0-0",
    children: [
      {
        label: "Leaf 0-0-1",
        value: "0-0-1",
      },
      {
        label: "Branch 0-0-2",
        value: "0-0-2",
        children: [
          {
            label: "Leaf 0-0-2-1",
            value: "0-0-2-1",
          },
          {
            label: "Leaf 0-0-2-2",
            value: "0-0-2-2",
          },
        ],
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
          {
            label: "Leaf 0-1-1-1",
            value: "0-1-1-1",
          },
          {
            label: "Leaf 0-1-1-2",
            value: "0-1-1-2",
          },
        ],
      },
      {
        label: "Leaf 0-1-2",
        value: "0-1-2",
      },
    ],
  },
];

function getTransferData(nodes: BranchNode[] = [], target: TransferItem[] = []): TransferItem[] {
  for (const item of nodes) {
    if (item.children) getTransferData(item.children, target);
    else target.push({ label: item.label, value: item.value });
  }
  return target;
}

function getTreeData(items: TransferItem[] = []): TreeNodeData[] {
  const values = new Set(items.map((item) => item.value));
  function travel(nodes: BranchNode[] = []): TreeNodeData[] {
    const next: TreeNodeData[] = [];
    for (const item of nodes) {
      if (item.children || values.has(item.value)) {
        next.push({
          label: item.label,
          value: item.value,
          children: item.children ? travel(item.children) : undefined,
        });
      }
    }
    return next;
  }
  return travel(treeData);
}

const transferData = getTransferData(treeData);
const defaultValue = [{ value: "0-0-2-1" }];

export default function TreeReportSelection() {
  return (
    <CTransfer
      data={transferData}
      defaultValue={defaultValue}
      renderSource={({ data, selectedKeys, onSelect }) => (
        <CTree
          checkable
          checkedStrategy="child"
          checkedValues={selectedKeys}
          data={getTreeData(data)}
          onCheck={(keys) => onSelect(keys)}
        />
      )}
    />
  );
}
