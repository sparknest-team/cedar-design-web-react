const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function RowNested() {
  return (
    <div style={{ padding: 14 }}>
      <CRow gutter={[24, 8]} role="group" aria-label="Outer row">
        <CCol span={14}>
          <div style={tile}>Operations</div>
          <CRow gutter={[6, 20]} role="group" aria-label="Inner row" style={{ marginBlockStart: 8 }}>
            <CCol span={12}><div style={tile}>Receive</div></CCol>
            <CCol span={12}><div style={tile}>Inspect</div></CCol>
          </CRow>
        </CCol>
        <CCol span={10}><div style={tile}>Notes</div></CCol>
      </CRow>
    </div>
  );
}
