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

export default function ColFlex() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <CRow gutter={12}>
        <CCol flex={1}>
          <div style={cellStyle}>1</div>
        </CCol>
        <CCol flex={2}>
          <div style={softCellStyle}>2</div>
        </CCol>
      </CRow>
      <CRow gutter={12} wrap={false}>
        <CCol flex="100px">
          <div style={cellStyle}>100px</div>
        </CCol>
        <CCol flex="auto">
          <div style={softCellStyle}>auto</div>
        </CCol>
      </CRow>
    </div>
  );
}
