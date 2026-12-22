import { useState } from "react";

type Range = (string | number | Date | undefined)[] | null | undefined;

export default function TimeRangeGrouping() {
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  const [value, setValue] = useState<Range>(["09:00", "18:00"]);

  return <section style={{ display: "grid", gap: 12, maxWidth: 480 }}>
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
    <CTimeRange editMode="direct" format="HH:mm" step={{ minute: 15 }}
      placeholder={["Shift start", "Shift end"]} rangeGrouping={grouping}
      value={value} onValueChange={setValue} />
    <p>Saved range{" "}<output aria-label="Saved range">{value?.length ? value.join(" – ") : "—"}</output></p>
  </section>;
}
