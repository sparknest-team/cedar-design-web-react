import type { CSSProperties } from "react";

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

export default function RowBasic() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <CRow>
        <CCol span={12}>
          <div style={cellStyle}>12</div>
        </CCol>
        <CCol span={12}>
          <div style={softCellStyle}>12</div>
        </CCol>
      </CRow>
      <CRow>
        {[1, 2, 3].map((i) => (
          <CCol key={i} span={8}>
            <div style={cellStyle}>8</div>
          </CCol>
        ))}
      </CRow>
    </div>
  );
}
