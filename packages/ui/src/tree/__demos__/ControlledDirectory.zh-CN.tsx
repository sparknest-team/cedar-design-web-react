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
    <CButton size="sm" onClick={() => {
      setExpanded(["operations"]);
      setSelected(["inventory"]);
    }}>打开库存</CButton>
    <CTree aria-label="团队目录" data={teams} multiple showLine
      selectedValues={selected} onSelect={setSelected}
      expandedValues={expanded} onExpand={setExpanded}
      renderIcon={({ isLeaf }) => <span aria-hidden="true">{isLeaf ? "•" : "▸"}</span>}
      renderExtra={node => <CButton size="xs" variant="text" disabled={node.disabled}
        aria-label={"查看详情：" + node.label} onClick={() => setDetails(String(node.label))}>
        详情
      </CButton>} />
    <p>已选择 <output>{selected.join(", ") || "无"}</output></p>
    <p>详情 <output>{details || "无"}</output></p>
  </section>;
}
