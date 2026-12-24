export default function CardCustomHeader() {
  return (
    <CCard
      title="备用标题"
      header={
        <header style={{ padding: 16 }}>
          <strong>自定义标题区域</strong>
          <p style={{ margin: "8px 0 0" }}>替换默认的标题与副标题区域。</p>
        </header>
      }
    >
      卡片正文内容
    </CCard>
  );
}
