const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function GridResponsive() {
  return (
    <CGrid cols={{ xs: 2, md: 4, lg: 6 }} rowGap={{ xs: 8, md: 16 }} colGap={{ xs: 6, md: 20 }}
      role="group" aria-label="Inventory overview">
      <CGrid.Item span={{ xs: 2, md: 2, lg: 3 }}><div style={tile}>All inventory</div></CGrid.Item>
      <CGrid.Item span={{ xs: 1, md: 1, lg: 2 }}><div style={tile}>Pending sort</div></CGrid.Item>
      <CGrid.Item><div style={tile}>Received</div></CGrid.Item>
    </CGrid>
  );
}
