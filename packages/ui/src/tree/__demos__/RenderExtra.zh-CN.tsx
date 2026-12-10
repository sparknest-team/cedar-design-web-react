import { useState } from "react";
import type { TreeNodeData, TreeNodeValue } from "@cedar-design/ui-react/tree";

const initialTreeData: TreeNodeData[] = [
  {
    label: "主干",
    value: "0-0",
    children: [
      { label: "叶节点", value: "0-0-1" },
      {
        label: "分支",
        value: "0-0-2",
        children: [{ label: "叶节点", value: "0-0-2-1" }],
      },
    ],
  },
  {
    label: "主干",
    value: "0-1",
    children: [
      {
        label: "分支",
        value: "0-1-1",
        children: [
          { label: "叶节点", value: "0-1-1-1" },
          { label: "叶节点", value: "0-1-1-2" },
        ],
      },
      { label: "叶节点", value: "0-1-2" },
    ],
  },
];

const isLeafNode = (_node: TreeNodeData, info: { isLeaf: boolean }) => info.isLeaf;

function appendChild(nodes: readonly TreeNodeData[], targetValue: TreeNodeValue | undefined): TreeNodeData[] {
  return nodes.map((node) => {
    if (node.value === targetValue) {
      const children = [...(node.children ?? [])];
      children.push({
        label: "新增节点",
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
          仅叶节点复选框
        </CCheckbox>
        <CCheckbox
          checked={leafSelectionOnly}
          onValueChange={(next) => setLeafSelectionOnly(Boolean(next))}
        >
          仅叶节点可选
        </CCheckbox>
        <CCheckbox checked={strict} onValueChange={(next) => setStrict(Boolean(next))}>
          严格勾选
        </CCheckbox>
        <CTag>已勾选：{checkedValues.join(", ") || "-"}</CTag>
        <CTag>已选中：{selectedValues.join(", ") || "-"}</CTag>
      </CSpace>
      <CTree
        aria-label="带额外操作的树"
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
            aria-label={`为 ${String(nodeData.label)} (${String(nodeData.value)}) 添加子节点`}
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
