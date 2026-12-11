export default function Icons() {
  return (
    <CTabs>
      <CTabs.TabsNavs aria-label="Delivery progress" prefix={<span>Shipment</span>} suffix={<span>Sample record</span>}>
        <CTabs.TabNav name="overview" title="Overview" icon={<span aria-hidden="true">◉</span>} itemVertical />
        <CTabs.TabNav name="tracking" title="Tracking" icon={<span aria-hidden="true">➜</span>} itemVertical />
      </CTabs.TabsNavs>
      <CTabs.TabsItems>
        <CTabs.TabItem name="overview">The order is confirmed.</CTabs.TabItem>
        <CTabs.TabItem name="tracking">The parcel has left the warehouse.</CTabs.TabItem>
      </CTabs.TabsItems>
    </CTabs>
  );
}
