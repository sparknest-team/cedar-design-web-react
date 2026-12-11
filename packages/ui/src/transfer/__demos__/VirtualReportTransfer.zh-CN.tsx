const reports = Array.from({ length: 1500 }, (_, index) => ({
  value: index + 1,
  label: `报表 ${index + 1}`,
}));

export default function VirtualReportTransfer() {
  return (
    <CTransfer data={reports} showSearch virtualScroll
      defaultValue={[{ value: 1 }, { value: 450 }]}
      sourceTitle="全部报表" targetTitle="订阅报表" />
  );
}
