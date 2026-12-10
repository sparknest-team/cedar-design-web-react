import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CardCustomHeader() {
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CCard header={<header style={{ paddingBlockEnd: 8 }}><h3 style={{ margin: 0 }}>Club notice</h3>
          <small>Updated this month</small></header>} variant="tonal">
        Open to visitors on Saturday afternoon.
      </CCard>
    </CConfigProvider>
  );
}
