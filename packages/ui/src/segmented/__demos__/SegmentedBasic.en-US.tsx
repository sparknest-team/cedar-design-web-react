export default function SegmentedBasic() {
  return (
    <CSegmented defaultValue="all" aria-label="Delivery status"
      options={[{ value: "all", label: "All" }, { value: "ready", label: "Ready" },
        { value: "sent", label: "Sent" }]} />
  );
}
