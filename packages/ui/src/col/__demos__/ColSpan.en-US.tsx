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

export default function ColSpan() {
  const [span, setSpan] = useState(8);
  const [offset, setOffset] = useState(4);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <span>Span</span>
        <CRadioGroup
          aria-label="Span"
          value={span}
          onValueChange={(value) => {
            if (typeof value === "number") setSpan(value);
          }}
        >
          {[4, 8, 12].map((value) => (
            <CRadio key={value} value={value}>
              {value}
            </CRadio>
          ))}
        </CRadioGroup>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <span>Offset</span>
        <CRadioGroup
          aria-label="Offset"
          value={offset}
          onValueChange={(value) => {
            if (typeof value === "number") setOffset(value);
          }}
        >
          {[0, 4, 8].map((value) => (
            <CRadio key={value} value={value}>
              {value}
            </CRadio>
          ))}
        </CRadioGroup>
      </div>
      <CRow gutter={12}>
        <CCol span={span} offset={offset}>
          <div style={cellStyle}>
            {span} / +{offset}
          </div>
        </CCol>
        <CCol span={4}>
          <div style={softCellStyle}>4</div>
        </CCol>
      </CRow>
    </div>
  );
}
