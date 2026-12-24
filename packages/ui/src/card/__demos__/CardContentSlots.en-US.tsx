export default function CardContentSlots() {
  return (
    <CCard
      topDivider
      bottomDivider
      cover={<div style={{ padding: 16 }}>Custom cover</div>}
      title={<strong>Custom title</strong>}
      titleAction={<CButton size="sm">More</CButton>}
      subtitle={<span>Custom subtitle</span>}
      description={<p style={{ margin: 0 }}>Custom description</p>}
      footer={<CButton status="primary">Confirm</CButton>}
    >
      Default content
    </CCard>
  );
}
