import { useState } from "react";
import type { TreeNodeData, TreeNodeValue } from "@cedar-design/ui-react/tree";

const initialTreeData: TreeNodeData[] = [
  {
    label: "Trunk",
    value: "0-0",
    children: [
      { label: "Leaf", value: "0-0-1" },
      {
        label: "Branch",
        value: "0-0-2",
        children: [{ label: "Leaf", value: "0-0-2-1" }],
      },
    ],
  },
  {
    label: "Trunk",
    value: "0-1",
    children: [
      {
        label: "Branch",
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

const isLeafNode = (_node: TreeNodeData, info: { isLeaf: boolean }) => info.isLeaf;

function appendChild(nodes: readonly TreeNodeData[], targetValue: TreeNodeValue | undefined): TreeNodeData[] {
  return nodes.map((node) => {
    if (node.value === targetValue) {
      const children = [...(node.children ?? [])];
      children.push({
        label: "new tree node",
        value: `${String(node.value)}-${children.length + 1}`,
      });
      return { ...node, children };
    }
    if (node.children?.length) {
      return { ...node, children: appendChild(node.children, targetValue) };
    }
    return node;
  });
}

export default function RenderExtra() {
  const [leafChecksOnly, setLeafChecksOnly] = useState(false);
  const [leafSelectionOnly, setLeafSelectionOnly] = useState(false);
  const [strict, setStrict] = useState(false);
  const [checkedValues, setCheckedValues] = useState<TreeNodeValue[]>([]);
  const [selectedValues, setSelectedValues] = useState<TreeNodeValue[]>([]);
  const [treeData, setTreeData] = useState<TreeNodeData[]>(initialTreeData);

  return (
    <div style={{ width: 500, maxWidth: "100%", padding: 2, overflow: "auto" }}>
      <CSpace wrap style={{ marginBottom: 12 }}>
        <CCheckbox
          checked={leafChecksOnly}
          onValueChange={(next) => setLeafChecksOnly(Boolean(next))}
        >
          Leaf checkboxes only
        </CCheckbox>
        <CCheckbox
          checked={leafSelectionOnly}
          onValueChange={(next) => setLeafSelectionOnly(Boolean(next))}
        >
          Leaf selection only
        </CCheckbox>
        <CCheckbox checked={strict} onValueChange={(next) => setStrict(Boolean(next))}>
          Strict checks
        </CCheckbox>
        <CTag>Checked: {checkedValues.join(", ") || "-"}</CTag>
        <CTag>Selected: {selectedValues.join(", ") || "-"}</CTag>
      </CSpace>
      <CTree
        aria-label="Tree with extra node actions"
        blockNode
        checkable={leafChecksOnly ? isLeafNode : true}
        selectable={leafSelectionOnly ? isLeafNode : true}
        checkStrictly={strict}
        data={treeData}
        onCheck={(keys) => setCheckedValues(keys)}
        onSelect={(keys) => setSelectedValues(keys)}
        renderExtra={(nodeData) => (
          <CButton
            variant="text"
            size="xs"
            aria-label={`Add child to ${String(nodeData.label)} (${String(nodeData.value)})`}
            style={{ position: "absolute", right: 8, top: 2 }}
            icon={<CIconPlus />}
            onClick={(event) => {
              event.stopPropagation();
              setTreeData((prev) => appendChild(prev, nodeData.value));
            }}
          />
        )}
      />
    </div>
  );
}
