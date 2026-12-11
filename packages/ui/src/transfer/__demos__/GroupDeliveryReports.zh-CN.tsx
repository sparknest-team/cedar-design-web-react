const reports = [
  { value: "sales", label: "门店销售", group: "财务", required: true },
  { value: "returns", label: "退货清单", group: "财务" },
  { value: "stock", label: "库存日报", group: "运营" },
  { value: "late", label: "延迟配送", group: "运营" },
];

export default function GroupDeliveryReports() {
  return (
    <CTransfer data={reports} defaultValue={[{ value: "sales" }, { value: "stock" }, { value: "late" }]}
      showSearch targetDraggable targetOperation="menu"
      targetFilterPlaceholder="搜索已选报表"
      sourceTitle="可选报表" targetTitle="订阅报表" />
  );
}
