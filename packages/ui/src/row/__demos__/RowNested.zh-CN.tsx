const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function RowNested() {
  return (
    <div style={{ padding: 14 }}>
      <CRow gutter={[24, 8]} role="group" aria-label="外层行">
        <CCol span={14}>
          <div style={tile}>运行状态</div>
          <CRow gutter={[6, 20]} role="group" aria-label="内层行" style={{ marginBlockStart: 8 }}>
            <CCol span={12}><div style={tile}>接收</div></CCol>
            <CCol span={12}><div style={tile}>核对</div></CCol>
          </CRow>
        </CCol>
        <CCol span={10}><div style={tile}>补充说明</div></CCol>
      </CRow>
    </div>
  );
}
