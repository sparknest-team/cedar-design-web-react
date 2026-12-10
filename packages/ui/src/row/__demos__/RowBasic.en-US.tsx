const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function RowBasic() {
  return (
    <CRow gutter={12}>
      <CCol span={8}><div style={tile}>Receive · 8</div></CCol>
      <CCol span={8}><div style={tile}>Inspect · 8</div></CCol>
      <CCol span={8}><div style={tile}>Store · 8</div></CCol>
    </CRow>
  );
}
