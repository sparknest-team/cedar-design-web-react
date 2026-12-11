const reports = [
  { value: "sales", label: "Store sales" },
  { value: "stock", label: "Daily inventory" },
  { value: "returns", label: "Returns" },
  { value: "late", label: "Late deliveries" },
];

export default function PickReports() {
  return (
    <CTransfer
      data={reports}
      defaultValue={[{ value: "sales" }]}
      sourceTitle="Available reports"
      targetTitle="Subscribed reports"
    />
  );
}
