export default function CardBasics() {
  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CCard title="Project overview" description="Keep the team informed." />
      <CCard
        title="Project overview"
        subtitle="Updated today"
        description="Keep the team informed."
        topDivider
        bottomDivider
        titleAction={<CButton size="sm">More</CButton>}
        footer={<CButton status="primary">View details</CButton>}
      >
        Release checklist and project updates.
      </CCard>
    </CSpace>
  );
}
