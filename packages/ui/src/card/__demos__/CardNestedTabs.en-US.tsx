import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CardNestedTabs() {
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CCard title="Project progress" headingLevel={3}>
        <CTabs defaultValue="summary">
          <CTabs.TabPane name="summary" title="Summary">
            <CCard title="Delivery plan" headingLevel={4} variant="tonal">Review on Friday.</CCard>
          </CTabs.TabPane>
          <CTabs.TabPane name="details" title="Details">
            <CCard title="Risk register" headingLevel={4} variant="tonal">No open items.</CCard>
          </CTabs.TabPane>
        </CTabs>
      </CCard>
    </CConfigProvider>
  );
}
