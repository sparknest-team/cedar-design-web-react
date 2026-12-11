export default function Extra() {
  return (
    <CCollapse>
      <CCollapse.Item
        headingLevel={3}
        region={false}
        title="北京今日头条科技有限公司"
        name="1"
        extra={"附加信息"}
      >
        <div>北京今日头条科技有限公司</div>
      </CCollapse.Item>
      <CCollapse.Item
        headingLevel={3}
        region={false}
        title="北京今日头条科技有限公司"
        name={2}
        extra={
          <CButton status="primary" size="sm">
            操作
          </CButton>
        }
      >
        <div>北京今日头条科技有限公司</div>
      </CCollapse.Item>
      <CCollapse.Item
        headingLevel={3}
        region={false}
        title="北京今日头条科技有限公司"
        name="3"
        extra={<CTag size="sm">城市</CTag>}
      >
        <div>北京今日头条科技有限公司</div>
      </CCollapse.Item>
    </CCollapse>
  );
}
