import { useState } from "react";
import type { TreeNodeData, TreeNodeValue } from "@cedar-design/ui-react/tree";
import { getFlattenTreeData, getKey2TreeNode, isLeafNode, isNodeSelectable } from "@cedar-design/ui-react/tree/utils";

interface Department extends TreeNodeData {
  key: TreeNodeValue;
  label: string;
  selectable: boolean;
  disabled: boolean;
  children?: Department[];
}
const departments: Department[] = [
  { key: "operations", value: "operations", label: "运营", selectable: false, disabled: false, children: [
    { key: "dispatch", value: "dispatch", label: "调度", selectable: true, disabled: false },
    { key: "archive", value: "archive", label: "档案", selectable: true, disabled: true },
  ] },
  { key: 0, value: 0, label: "库存", selectable: true, disabled: false },
];
const directory = getKey2TreeNode(getFlattenTreeData(departments));
const selectableLeaves = [...directory.values()].filter(node => isLeafNode(node) && isNodeSelectable(node));

export default function TreeUtilityDirectory() {
  const [selected, setSelected] = useState<TreeNodeValue[]>([]);
  const selection = selected.flatMap(key => directory.get(key)?.label ?? []);
  return (
    <section aria-label="按键查找树节点" style={{ display: "grid", gap: 12 }}>
      <CTree aria-label="部门目录" data={departments} defaultExpandAll selectedValues={selected} onSelect={setSelected} />
      <p>可选择的叶子节点 {selectableLeaves.map(node => node.label).join(" / ")}</p>
      <p>已选择 <output>{selection.join(" / ") || "未选择"}</output></p>
    </section>
  );
}
