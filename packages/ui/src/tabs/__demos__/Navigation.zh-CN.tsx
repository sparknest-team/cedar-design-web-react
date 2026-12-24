export default function Navigation() {
  return (
    <CTabs defaultValue="overview">
      <CTabsNavs aria-label="内容分类">
        <CTabNav name="overview" title="概览" />
        <CTabNav name="details" title="详情" />
        <CTabNav name="settings" title="设置" />
      </CTabsNavs>
    </CTabs>
  );
}
