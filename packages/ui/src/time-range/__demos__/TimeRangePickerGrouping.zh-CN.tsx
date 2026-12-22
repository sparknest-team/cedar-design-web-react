import { useState } from "react";

export default function TimeRangePickerGrouping() {
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  const [value, setValue] = useState(["09:00", "18:00"]);

  return <section style={{ display: "grid", gap: 12 }}>
    <CRadioGroup
      variant="enclosed"
      size="sm"
      aria-label="范围分组"
      value={grouping}
      options={[
        { label: "并排显示起止列", value: "part" },
        { label: "逐端点编辑", value: "endpoint" },
      ]}
      onValueChange={(next) => setGrouping(next === "endpoint" ? "endpoint" : "part")}
    />
    <CTimeRangePicker format="HH:mm" step={{ minute: 15 }} rangeGrouping={grouping}
      value={value} onValueChange={setValue} />
    <p>已保存时段{" "}<output aria-label="已保存时段">{value.join(" – ")}</output></p>
  </section>;
}
