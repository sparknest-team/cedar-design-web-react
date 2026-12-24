export default function TabsDemo() {
  return (
    <CTabs defaultValue="overview" tabListAriaLabel="页面内容">
      <CTabPane name="overview" title="概览">
        概览内容
      </CTabPane>
      <CTabPane name="details" title="详情">
        详情内容
      </CTabPane>
      <CTabPane name="settings" title="设置">
        设置内容
      </CTabPane>
    </CTabs>
  );
}
