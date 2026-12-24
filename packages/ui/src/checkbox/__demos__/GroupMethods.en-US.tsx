import { useRef, useState } from "react";
import type { CheckboxGroupInstance, CheckboxValue } from "@cedar-design/ui-react/checkbox";

const options = [
  { value: "a", label: "Task A" },
  { value: "b", label: "Task B" },
  { value: "c", label: "Task C" },
  { value: "locked", label: "Read only; selection retained", readonly: true },
  { value: "disabled", label: "Disabled; no interaction", disabled: true },
];

export default function GroupMethods() {
  const group = useRef<CheckboxGroupInstance>(null);
  const [selected, setSelected] = useState<CheckboxValue[] | null>(["remote", "locked", "a"]);
  const [proposal, setProposal] = useState<CheckboxValue[]>([]);
  const [reverse, setReverse] = useState(false);

  return <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <p style={{ margin: 0 }}>Up to 4 items (including unloaded remote). Check all or invert selection while retaining read-only and unloaded selections.</p>
    <CCheckbox.Group ref={group} value={selected} onValueChange={setSelected} max={4}
      orientation="vertical" options={reverse ? [...options].reverse() : options} />
    <CSpace wrap>
      <CButton onClick={() => setProposal(group.current?.checkAll() ?? [])}>Check all</CButton>
      <CButton onClick={() => setProposal(group.current?.inverseAll() ?? [])}>Invert</CButton>
      <CButton onClick={() => setReverse(previous => !previous)}>Reorder options</CButton>
    </CSpace>
    <p style={{ margin: 0 }}>Current value: {JSON.stringify(selected)}</p>
    <p style={{ margin: 0 }}>Return value: {JSON.stringify(proposal)}</p>
  </section>;
}
