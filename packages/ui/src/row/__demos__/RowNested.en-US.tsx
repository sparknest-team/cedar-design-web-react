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

export default function RowNested() {
  return (
    <div>
      <CRow gutter={24}>
        <CCol span={16}>
          <CRow gutter={8}>
            <CCol span={12}>
              <div style={cellStyle}>Inner 12</div>
            </CCol>
            <CCol span={12}>
              <div style={softCellStyle}>Inner 12</div>
            </CCol>
          </CRow>
        </CCol>
        <CCol span={8}>
          <div style={cellStyle}>Outer 8</div>
        </CCol>
      </CRow>
    </div>
  );
}
