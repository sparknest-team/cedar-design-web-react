import { useState } from "react";
import type { TreeNodeValue } from "@cedar-design/ui-react/tree";

const teams = [
  { value: "operations", label: "运营", children: [
    { value: "dispatch", label: "调度" },
    { value: "inventory", label: "库存" },
  ] },
  { value: "finance", label: "财务", disabled: true },
];

export default function ControlledDirectory() {
  const [selected, setSelected] = useState<TreeNodeValue[]>(["dispatch"]);
  const [expanded, setExpanded] = useState<TreeNodeValue[]>(["operations"]);
  const [details, setDetails] = useState("");
  return <section>
    <button type="button" onClick={() => {
      setExpanded(["operations"]);
      setSelected(["inventory"]);
    }}>打开库存</button>
    <CTree aria-label="团队目录" data={teams} multiple showLine
      selectedValues={selected} onSelect={setSelected}
      expandedValues={expanded} onExpand={setExpanded}
      renderIcon={({ isLeaf }) => <span aria-hidden="true">{isLeaf ? "•" : "▸"}</span>}
      renderExtra={node => <button type="button" disabled={node.disabled}
        aria-label={"查看详情：" + node.label} onClick={() => setDetails(String(node.label))}>
        详情
      </button>} />
    <p>已选择 <output>{selected.join(", ") || "无"}</output></p>
    <p>详情 <output>{details || "无"}</output></p>
  </section>;
}
