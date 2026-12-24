export default function CustomStyle() {
  return (
    <CTabs
      defaultValue="overview"
      itemClass="custom-tab-content"
      itemStyle={{ padding: "16px" }}
      itemWrapperClass="custom-tab-panel"
      itemWrapperStyle={{ border: "1px solid currentColor", borderRadius: "8px" }}
      tabClass="custom-tab-label"
      tabStyle={{ borderRadius: "8px" }}
    >
      <CTabsNavs style={{ paddingInline: 0 }}>
        <CTabNav name="overview" title="概览" />
        <CTabNav name="details" title="详情" />
      </CTabsNavs>
      <CTabsItems>
        <CTabItem name="overview">统一设置导航、内容和内容外层样式。</CTabItem>
        <CTabItem name="details">自定义类名保留内置选中状态，样式支持响应式更新。</CTabItem>
      </CTabsItems>
    </CTabs>
  );
}
