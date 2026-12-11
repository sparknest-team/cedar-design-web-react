const reports = Array.from({ length: 1500 }, (_, index) => ({
  value: index + 1,
  label: `Report ${index + 1}`,
}));

export default function VirtualReportTransfer() {
  return (
    <CTransfer
      data={reports}
      showSearch
      virtualScroll
      defaultValue={[{ value: 1 }, { value: 450 }]}
      sourceTitle="All reports"
      targetTitle="Subscribed reports"
    />
  );
}
