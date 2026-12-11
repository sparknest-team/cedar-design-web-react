import { useState } from "react";

const initialItems = [
  { label: "A", value: 70 },
  { label: "B", value: 50, color: "#722ed1" },
  { label: "C", value: 10, color: "#0fc6c2" },
];

export default function ProgressGroupDemo() {
  const [max, setMax] = useState(100);
  const [visible, setVisible] = useState(true);
  const [tooltip, setTooltip] = useState(true);
  const items = visible ? initialItems : [];
  return (
    <CSpace direction="column" size="24px" data-demo-capacity>
      <CSpace wrap>
        <CButton onClick={() => setMax(value => value === 100 ? 200 : 100)}>Capacity: {max}</CButton>
        <CButton onClick={() => setVisible(value => !value)}>{visible ? "Clear data" : "Restore data"}</CButton>
        <CButton onClick={() => setTooltip(value => !value)}>Tooltips: {tooltip ? "on" : "off"}</CButton>
      </CSpace>
      <CProgressGroup items={items} max={max} tooltip={tooltip} showText aria-label="Capacity line" />
      <CProgressGroup mode="circle" items={items} max={max} tooltip={tooltip} showText aria-label="Capacity circle" />
      <p aria-live="polite">Items: {items.length}; capacity: {max}; tooltips: {tooltip ? "on" : "off"}</p>
    </CSpace>
  );
}
