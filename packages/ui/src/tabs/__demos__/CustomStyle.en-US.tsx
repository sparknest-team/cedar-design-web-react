export default function CustomStyle() {
  return (
    <CTabs tabListAriaLabel="Delivery progress" variant="outline"
      itemStyle={{ padding: 16 }} itemWrapperStyle={{ border: "1px solid #a8b4c0", borderRadius: 8 }}
      tabStyle={{ fontWeight: 600 }}>
      <CTabs.TabPane name="overview" title="Overview">The order is confirmed.</CTabs.TabPane>
        <CTabs.TabPane name="tracking" title="Tracking">The parcel has left the warehouse.</CTabs.TabPane>
    </CTabs>
  );
}
