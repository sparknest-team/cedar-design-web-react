const reports = [
  { value: "sales", label: "Store sales" },
  { value: "stock", label: "Daily inventory" },
  { value: "returns", label: "Returns" },
  { value: "late", label: "Late deliveries" },
];

export default function RenderReportOptions() {
  return (
    <CTransfer
      data={reports}
      defaultValue={[{ value: "sales" }]}
      sourceTitle="Available reports"
      targetTitle="Subscribed reports"
      renderItem={({ value, label }) => (
        <span style={{ display: "inline-flex", gap: 8, alignItems: "baseline" }}>
          <span>{label}</span>
          <code>{value}</code>
        </span>
      )}
    />
  );
}
