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
  { key: "operations", value: "operations", label: "Operations", selectable: false, disabled: false, children: [
    { key: "dispatch", value: "dispatch", label: "Dispatch", selectable: true, disabled: false },
    { key: "archive", value: "archive", label: "Archive", selectable: true, disabled: true },
  ] },
  { key: 0, value: 0, label: "Inventory", selectable: true, disabled: false },
];
const directory = getKey2TreeNode(getFlattenTreeData(departments));
const selectableLeaves = [...directory.values()].filter(node => isLeafNode(node) && isNodeSelectable(node));

export default function TreeUtilityDirectory() {
  const [selected, setSelected] = useState<TreeNodeValue[]>([]);
  const selection = selected.flatMap(key => directory.get(key)?.label ?? []);
  return (
    <section aria-label="Look up tree nodes by key" style={{ display: "grid", gap: 12 }}>
      <CTree aria-label="Department directory" data={departments} defaultExpandAll selectedValues={selected} onSelect={setSelected} />
      <p>Selectable leaves {selectableLeaves.map(node => node.label).join(" / ")}</p>
      <p>Selection <output>{selection.join(" / ") || "No selection"}</output></p>
    </section>
  );
}
