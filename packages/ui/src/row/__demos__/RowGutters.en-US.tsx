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

const softCellStyle: CSSProperties = {
  ...cellStyle,
  opacity: 0.7,
};

export default function RowGutters() {
  const [gap, setGap] = useState(16);
  const [vertical, setVertical] = useState(true);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <CRadioGroup
          aria-label="Gutter"
          value={gap}
          onValueChange={(value) => {
            if (typeof value === "number") setGap(value);
          }}
        >
          {[0, 8, 16, 24].map((value) => (
            <CRadio key={value} value={value}>
              {value}px
            </CRadio>
          ))}
        </CRadioGroup>
        <CSwitch
          value={vertical}
          onValueChange={(value) => setVertical(Boolean(value))}
          aria-label="Vertical gutter"
        />
        <span>Vertical gap</span>
      </div>
      <CRow gutter={[gap, vertical ? gap : 0]}>
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <CCol key={i} span={8}>
            <div style={cellStyle}>{i}</div>
          </CCol>
        ))}
      </CRow>
      <CRow gutter={[{ xs: 8, md: 24 }, { xs: 8, md: 16 }]}>
        {[1, 2, 3, 4].map((i) => (
          <CCol key={i} span={12}>
            <div style={softCellStyle}>Responsive gap</div>
          </CCol>
        ))}
      </CRow>
    </div>
  );
}
