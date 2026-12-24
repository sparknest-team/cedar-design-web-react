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
        <CTabNav name="overview" title="Overview" />
        <CTabNav name="details" title="Details" />
      </CTabsNavs>
      <CTabsItems>
        <CTabItem name="overview">Set styles for the navigation, content and wrapper.</CTabItem>
        <CTabItem name="details">
          Keep the built-in selected state with a custom class. Styles update reactively.
        </CTabItem>
      </CTabsItems>
    </CTabs>
  );
}
