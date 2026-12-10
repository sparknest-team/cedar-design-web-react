const reports = [
  { value: "sales", label: "Store sales" },
  { value: "stock", label: "Daily inventory" },
  { value: "returns", label: "Returns" },
  { value: "late", label: "Late deliveries" },
];

export default function SearchTransferReports() {
  return (
    <CTransfer
      data={reports}
      defaultValue={[{ value: "sales" }, { value: "stock" }]}
      showSearch
      sourceTitle="Available reports"
      targetTitle="Subscribed reports"
      sourceFilterPlaceholder="Find available reports"
      targetFilterPlaceholder="Find subscribed reports"
    />
  );
}
