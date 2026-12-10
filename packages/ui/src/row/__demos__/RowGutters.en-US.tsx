const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function RowGutters() {
  return (
    <div style={{ padding: 12 }}>
      <CRow gutter={[{ xs: 8, md: 24 }, { xs: 6, md: 16 }]} role="group" aria-label="Responsive gutters">
        {[1, 2, 3, 4].map(id => (
          <CCol key={id} span={12}><div style={tile}>Shelf {id}</div></CCol>
        ))}
      </CRow>
    </div>
  );
}
