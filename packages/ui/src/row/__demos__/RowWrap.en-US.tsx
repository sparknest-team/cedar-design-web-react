import { useState, type CSSProperties } from "react";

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

export default function RowWrap() {
  const [wrap, setWrap] = useState(true);
  const [div, setDiv] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <CSwitch
          value={wrap}
          onValueChange={(value) => setWrap(Boolean(value))}
          aria-label="Wrap"
        />
        <span>Wrap</span>
        <CSwitch
          value={div}
          onValueChange={(value) => setDiv(Boolean(value))}
          aria-label="Plain div"
        />
        <span>Plain div</span>
      </div>
      <div style={{ overflow: "auto", padding: 8 }}>
        <CRow wrap={wrap} div={div}>
          {[1, 2, 3].map((i) => (
            <CCol key={i} span={12}>
              <div style={cellStyle}>{i}</div>
            </CCol>
          ))}
        </CRow>
      </div>
    </div>
  );
}
