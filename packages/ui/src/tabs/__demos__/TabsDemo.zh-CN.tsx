export default function DeliveryTabs() {
  return <CTabs tabListAriaLabel="配送进度" activationMode="manual" lazyLoad>
    <CTabPane name="order" title="订单">订单已确认</CTabPane>
    <CTabPane name="tracking" title="物流">包裹已发出</CTabPane>
  </CTabs>;
}
