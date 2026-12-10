const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function RowBasic() {
  return (
    <CRow gutter={12}>
      <CCol span={8}><div style={tile}>接收 · 8</div></CCol>
      <CCol span={8}><div style={tile}>核对 · 8</div></CCol>
      <CCol span={8}><div style={tile}>上架 · 8</div></CCol>
    </CRow>
  );
}
