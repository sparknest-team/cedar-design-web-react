import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CardSizeAndHeadings() {
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "grid", gap: 12 }}>
        <CCard headingLevel={3} size="sm" title="Compact summary">For a compact list.</CCard>
        <CCard headingLevel={4} size="md" title="Summary details">This heading is one level below the summary.</CCard>
        <CCard headingLevel={5} size="lg" title="Additional details">A more spacious layout.</CCard>
      </div>
    </CConfigProvider>
  );
}
