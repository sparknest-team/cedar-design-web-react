const reports = [
  { value: "sales", label: "门店销售" },
  { value: "stock", label: "库存日报" },
  { value: "returns", label: "退货清单" },
  { value: "late", label: "延迟配送" },
];

export default function SearchTransferReports() {
  return (
    <CTransfer data={reports} defaultValue={[{ value: "sales" }, { value: "stock" }]}
      showSearch sourceTitle="可选报表" targetTitle="订阅报表"
      sourceFilterPlaceholder="搜索可选报表"
      targetFilterPlaceholder="搜索已订阅报表" />
  );
}
