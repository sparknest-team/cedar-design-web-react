export default function CustomStyle() {
  return (
    <CTabs tabListAriaLabel="配送进度" variant="outline"
      itemStyle={{ padding: 16 }} itemWrapperStyle={{ border: "1px solid #a8b4c0", borderRadius: 8 }}
      tabStyle={{ fontWeight: 600 }}>
      <CTabs.TabPane name="overview" title="概览">订单已确认。</CTabs.TabPane>
        <CTabs.TabPane name="tracking" title="物流">包裹已从仓库发出。</CTabs.TabPane>
    </CTabs>
  );
}
