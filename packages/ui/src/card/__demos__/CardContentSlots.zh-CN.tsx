export default function CardContentSlots() {
  return (
    <CCard
      topDivider
      bottomDivider
      cover={<div style={{ padding: 16 }}>自定义封面</div>}
      title={<strong>自定义标题</strong>}
      titleAction={<CButton size="sm">更多</CButton>}
      subtitle={<span>自定义副标题</span>}
      description={<p style={{ margin: 0 }}>自定义描述信息</p>}
      footer={<CButton status="primary">确认</CButton>}
    >
      默认正文内容
    </CCard>
  );
}
