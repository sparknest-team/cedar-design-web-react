const reports = [
  { value: "sales", label: "门店销售" },
  { value: "stock", label: "库存日报" },
  { value: "returns", label: "退货清单" },
  { value: "late", label: "延迟配送" },
];

export default function PickReports() {
  return (
    <CTransfer data={reports} defaultValue={[{ value: "sales" }]}
      sourceTitle="可选报表" targetTitle="订阅报表" />
  );
}
