export default function TabsDemo() {
  return (
    <CTabs defaultValue="overview" tabListAriaLabel="Page content">
      <CTabPane name="overview" title="Overview">
        Overview content
      </CTabPane>
      <CTabPane name="details" title="Details">
        Detail content
      </CTabPane>
      <CTabPane name="settings" title="Settings">
        Settings content
      </CTabPane>
    </CTabs>
  );
}
