import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CardBasics() {
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CCard title="Delivery information" subtitle="Arrives on Friday" headingLevel={3}>
        Reception will notify you when the parcel arrives.
      </CCard>
    </CConfigProvider>
  );
}
