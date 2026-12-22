import { useState } from "react";

export default function TimeRangePickerGrouping() {
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  const [value, setValue] = useState(["09:00", "18:00"]);

  return <section style={{ display: "grid", gap: 12 }}>
    <CRadioGroup
      variant="enclosed"
      size="sm"
      aria-label="Range grouping"
      value={grouping}
      options={[
        { label: "Paired time columns", value: "part" },
        { label: "By endpoint", value: "endpoint" },
      ]}
      onValueChange={(next) => setGrouping(next === "endpoint" ? "endpoint" : "part")}
    />
    <CTimeRangePicker format="HH:mm" step={{ minute: 15 }} rangeGrouping={grouping}
      value={value} onValueChange={setValue} />
    <p>Saved range{" "}<output aria-label="Saved range">{value.join(" – ")}</output></p>
  </section>;
}
