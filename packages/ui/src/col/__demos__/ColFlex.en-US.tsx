const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function ColFlex() {
  return (
    <CRow gutter={0} wrap={false} role="group" aria-label="Flexible widths">
      <CCol flex={1}><div style={tile}>1</div></CCol>
      <CCol flex={2}><div style={tile}>2</div></CCol>
      <CCol flex="88px"><div style={tile}>88px</div></CCol>
    </CRow>
  );
}
