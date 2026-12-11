import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CardHoverable() {
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CCard hoverable style={{ width: "100%", maxWidth: 360 }} title="Weekly tasks" subtitle="Awaiting review">
        Review the delivery address and deadline.
      </CCard>
    </CConfigProvider>
  );
}
