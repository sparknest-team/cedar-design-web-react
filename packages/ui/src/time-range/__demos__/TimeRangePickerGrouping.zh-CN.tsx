import { useState } from "react";

export default function TimeRangePickerGrouping() {
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  const [value, setValue] = useState(["09:00", "18:00"]);

  return <section style={{ display: "grid", gap: 12 }}>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <CButton size="sm" variant={grouping === "part" ? "tonal" : "text"}
        aria-pressed={grouping === "part"} onClick={() => setGrouping("part")}>并排显示起止列</CButton>
      <CButton size="sm" variant={grouping === "endpoint" ? "tonal" : "text"}
        aria-pressed={grouping === "endpoint"} onClick={() => setGrouping("endpoint")}>逐端点编辑</CButton>
    </div>
    <CTimeRangePicker format="HH:mm" step={{ minute: 15 }} rangeGrouping={grouping}
      value={value} onValueChange={setValue} />
    <p>已保存时段{" "}<output aria-label="已保存时段">{value.join(" – ")}</output></p>
  </section>;
}
