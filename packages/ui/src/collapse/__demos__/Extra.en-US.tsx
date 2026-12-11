export default function Extra() {
  return (
    <CCollapse>
      <CCollapse.Item
        headingLevel={3}
        region={false}
        title="Beijing Toutiao Technology Co., Ltd."
        name="1"
        extra={"Extra"}
      >
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </CCollapse.Item>
      <CCollapse.Item
        headingLevel={3}
        region={false}
        title="Beijing Toutiao Technology Co., Ltd."
        name={2}
        extra={
          <CButton status="primary" size="sm">
            Action
          </CButton>
        }
      >
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </CCollapse.Item>
      <CCollapse.Item
        headingLevel={3}
        region={false}
        title="Beijing Toutiao Technology Co., Ltd."
        name="3"
        extra={<CTag size="sm">city</CTag>}
      >
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </CCollapse.Item>
    </CCollapse>
  );
}
