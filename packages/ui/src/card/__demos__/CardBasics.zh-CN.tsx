export default function CardBasics() {
  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CCard title="项目概览" description="同步团队最新进展。" />
      <CCard
        title="项目概览"
        subtitle="今日更新"
        description="同步团队最新进展。"
        topDivider
        bottomDivider
        titleAction={<CButton size="sm">更多</CButton>}
        footer={<CButton status="primary">查看详情</CButton>}
      >
        发版检查清单与项目动态。
      </CCard>
    </CSpace>
  );
}
