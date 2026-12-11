import { useState } from "react";
import type { TreeNodeData, TreeNodeValue } from "@cedar-design/ui-react/tree";

const allCheckedValues: TreeNodeValue[] = [
  "0-0",
  "0-0-1",
  "0-0-2",
  "0-0-2-1",
  "0-1",
  "0-1-1",
  "0-1-2",
];
const allExpandedValues: TreeNodeValue[] = ["0-0", "0-1", "0-0-2"];

const treeData: TreeNodeData[] = [
  {
    label: "主干 0-0",
    value: "0-0",
    children: [
      { label: "叶节点 0-0-1", value: "0-0-1" },
      {
        label: "分支 0-0-2",
        value: "0-0-2",
        children: [{ label: "叶节点 0-0-2-1", value: "0-0-2-1" }],
      },
    ],
  },
  {
    label: "主干 0-1",
    value: "0-1",
    children: [
      { label: "叶节点 0-1-1", value: "0-1-1" },
      { label: "叶节点 0-1-2", value: "0-1-2" },
    ],
  },
];

export default function ControlledTree() {
  const [selectedValues, setSelectedValues] = useState<TreeNodeValue[]>([]);
  const [checkedValues, setCheckedValues] = useState<TreeNodeValue[]>([]);
  const [expandedValues, setExpandedValues] = useState<TreeNodeValue[]>([]);

  function toggleChecked() {
    setCheckedValues((prev) => (prev.length ? [] : allCheckedValues));
  }

  function toggleExpanded() {
    setExpandedValues((prev) => (prev.length ? [] : allExpandedValues));
  }

  return (
    <div>
      <CButtonGroup style={{ marginBottom: 20 }}>
        <CButton status="primary" onClick={toggleChecked}>
          {checkedValues.length ? "取消全选" : "全选"}
        </CButton>
        <CButton status="primary" onClick={toggleExpanded}>
          {expandedValues.length ? "全部收起" : "全部展开"}
        </CButton>
      </CButtonGroup>
      <CTree
        aria-label="受控状态树"
        checkable
        selectedValues={selectedValues}
        checkedValues={checkedValues}
        expandedValues={expandedValues}
        onSelect={(keys) => setSelectedValues(keys)}
        onCheck={(keys) => setCheckedValues(keys)}
        onExpand={(keys) => setExpandedValues(keys)}
        data={treeData}
      />
    </div>
  );
}
