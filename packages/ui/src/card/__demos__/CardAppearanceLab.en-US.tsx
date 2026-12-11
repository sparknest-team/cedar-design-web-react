import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CardAppearanceLab() {
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))", gap: 12 }}>
        <CCard title="Default" variant="default" elevation={2}>Elevation marks the surface.</CCard>
        <CCard title="Outline" variant="outline">A border defines the edge.</CCard>
        <CCard title="Tonal" variant="tonal">A tinted surface frames the content.</CCard>
      </div>
    </CConfigProvider>
  );
}
