export default function SegmentedBasic() {
  return (
    <CSegmented defaultValue="all" aria-label="配送状态"
      options={[{ value: "all", label: "全部" }, { value: "ready", label: "待发货" },
        { value: "sent", label: "已发货" }]} />
  );
}
