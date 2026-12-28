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

export default function ColResponsive() {
  return (
    <div>
      <p>xs → sm (576px) → md (768px). Hidden columns return at larger breakpoints.</p>
      <CRow gutter={[12, 12]}>
        <CCol xs={24} sm={12} md={8}>
          <div style={cellStyle}>24 / 12 / 8</div>
        </CCol>
        <CCol xs={0} sm={12} md={8}>
          <div style={softCellStyle}>Hidden / 12 / 8</div>
        </CCol>
        <CCol
          span={8}
          xs={{ span: 20, offset: 4, order: 2 }}
          md={{ span: 8, offset: 0, order: 0 }}
        >
          <div style={cellStyle}>Reset offset / order</div>
        </CCol>
      </CRow>
    </div>
  );
}
