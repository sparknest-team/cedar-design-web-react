const reports = [
  { value: "sales", label: "Store sales", group: "Finance", required: true },
  { value: "returns", label: "Returns", group: "Finance" },
  { value: "stock", label: "Daily inventory", group: "Operations" },
  { value: "late", label: "Late deliveries", group: "Operations" },
];

export default function GroupDeliveryReports() {
  return (
    <CTransfer
      data={reports}
      defaultValue={[{ value: "sales" }, { value: "stock" }, { value: "late" }]}
      showSearch
      targetDraggable
      targetOperation="menu"
      targetFilterPlaceholder="Find selected reports"
      sourceTitle="Available reports"
      targetTitle="Subscribed reports"
    />
  );
}
