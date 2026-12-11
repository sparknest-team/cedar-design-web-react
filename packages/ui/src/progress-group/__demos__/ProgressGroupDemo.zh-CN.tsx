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
        <CButton onClick={() => setMax(value => value === 100 ? 200 : 100)}>容量：{max}</CButton>
        <CButton onClick={() => setVisible(value => !value)}>{visible ? "清空数据" : "恢复数据"}</CButton>
        <CButton onClick={() => setTooltip(value => !value)}>提示：{tooltip ? "开" : "关"}</CButton>
      </CSpace>
      <CProgressGroup items={items} max={max} tooltip={tooltip} showText aria-label="线形容量" />
      <CProgressGroup mode="circle" items={items} max={max} tooltip={tooltip} showText aria-label="环形容量" />
      <p aria-live="polite">项目：{items.length}；容量：{max}；提示：{tooltip ? "开" : "关"}</p>
    </CSpace>
  );
}
