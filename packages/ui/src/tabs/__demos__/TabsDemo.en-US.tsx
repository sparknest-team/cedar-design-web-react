export default function DeliveryTabs() {
  return <CTabs tabListAriaLabel="Delivery progress" activationMode="manual" lazyLoad>
    <CTabPane name="order" title="Order">Order confirmed</CTabPane>
    <CTabPane name="tracking" title="Tracking">Parcel dispatched</CTabPane>
  </CTabs>;
}
