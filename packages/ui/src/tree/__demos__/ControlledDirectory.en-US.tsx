import { useState } from "react";
import type { TreeNodeValue } from "@cedar-design/ui-react/tree";

const teams = [
  { value: "operations", label: "Operations", children: [
    { value: "dispatch", label: "Dispatch" },
    { value: "inventory", label: "Inventory" },
  ] },
  { value: "finance", label: "Finance", disabled: true },
];

export default function ControlledDirectory() {
  const [selected, setSelected] = useState<TreeNodeValue[]>(["dispatch"]);
  const [expanded, setExpanded] = useState<TreeNodeValue[]>(["operations"]);
  const [details, setDetails] = useState("");
  return <section>
    <CButton size="sm" onClick={() => {
      setExpanded(["operations"]);
      setSelected(["inventory"]);
    }}>Open inventory</CButton>
    <CTree aria-label="Team directory" data={teams} multiple showLine
      selectedValues={selected} onSelect={setSelected}
      expandedValues={expanded} onExpand={setExpanded}
      renderIcon={({ isLeaf }) => <span aria-hidden="true">{isLeaf ? "•" : "▸"}</span>}
      renderExtra={node => <CButton size="xs" variant="text" disabled={node.disabled}
        aria-label={"Details for " + node.label} onClick={() => setDetails(String(node.label))}>
        Details
      </CButton>} />
    <p>Selected <output>{selected.join(", ") || "None"}</output></p>
    <p>Details <output>{details || "None"}</output></p>
  </section>;
}
