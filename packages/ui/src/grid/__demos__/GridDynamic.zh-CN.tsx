import { useRef, useState, type CSSProperties } from "react";

const cellStyle: CSSProperties = {
  boxSizing: "border-box",
  padding: 12,
  minWidth: 0,
  borderRadius: 4,
  background: "var(--c-sys-color-action-primary)",
  color: "var(--c-color-white)",
  textAlign: "center",
  overflowWrap: "anywhere",
};

const softCellStyle: CSSProperties = {
  ...cellStyle,
  opacity: 0.7,
};

export default function GridDynamic() {
  const [items, setItems] = useState([1, 2, 3, 4, 5]);
  const next = useRef(6);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <CButton
          onClick={() => {
            const id = next.current++;
            setItems((prev) => [id, ...prev]);
          }}
        >
          在开头插入
        </CButton>
        <CButton
          disabled={!items.length}
          onClick={() => setItems((prev) => prev.slice(1))}
        >
          移除首项
        </CButton>
        <CButton onClick={() => setItems((prev) => [...prev].reverse())}>
          反转顺序
        </CButton>
      </div>
      <CGrid cols={3} colGap={12} rowGap={12} collapsed>
        {items.map((i) => (
          <CGridItem key={i} style={cellStyle}>
            {i}
          </CGridItem>
        ))}
        <CGridItem suffix style={softCellStyle}>
          {({ overflow }) => (overflow ? "…" : "结束")}
        </CGridItem>
      </CGrid>
    </div>
  );
}
